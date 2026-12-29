#!/bin/bash
# Run this on a Raspberry Pi (or any Debian/Ubuntu computer) that stays plugged into one or more Portals by USB.
# It installs a small service that starts Kiosk Satellite's update helper after every Portal reboot,
# so updates from Home Assistant install with no tap. See docs/PORTAL_PI_HELPER.md.
#
#   ./pi-helper-install.sh                  install (or update)
#   ./pi-helper-install.sh <webhook-url>    also report problems to a Home Assistant webhook
#   ./pi-helper-install.sh remove           take it off again
set -eu
if [ "${1:-}" = remove ]; then
  sudo systemctl disable --now portal-helper 2>/dev/null || true
  sudo rm -f /etc/systemd/system/portal-helper.service /usr/local/bin/portal-helper.sh /etc/default/portal-helper
  sudo systemctl daemon-reload; echo "Removed."; exit 0
fi
command -v adb >/dev/null && command -v curl >/dev/null || { sudo apt-get update -qq; sudo apt-get install -y -qq adb curl; }
sudo tee /usr/local/bin/portal-helper.sh >/dev/null <<'R'
#!/bin/bash
# Installed by pi-helper-install.sh. Only touches devices made by Facebook/Meta that have Kiosk Satellite.
URI='content://me.jxl.kiosk_satellite.update-helper/start'
declare -A last seen sent bad
say() { [ "${seen[$1]:-}" = "$2" ] || { seen[$1]="$2"; echo "$1: $2"; }; }
report() { # serial state detail: one report when a problem has lasted 5 minutes, one when it is fine again
  [ -n "${WEBHOOK:-}" ] && [ "${sent[$1]:-ok}" != "$2" ] || return 0
  local d; d=$(printf '%s' "$3" | tr -d '"\\\r\n')
  [ "$(curl -s -m 10 -o /dev/null -w '%{http_code}' -X POST -H 'Content-Type: application/json' "$WEBHOOK" -d "{\"portal\":\"$1\",\"state\":\"$2\",\"detail\":\"$d\"}")" = 200 ] && sent[$1]=$2
}
good() { bad[$1]=0; say "$1" "$2"; report "$1" ok "$2"; }
poor() { bad[$1]=$(( ${bad[$1]:-0} + 1 )); last[$1]=0; say "$1" "$2"; [ "${bad[$1]}" -ge 15 ] && report "$1" problem "$2"; return 0; }
declare -A known
while true; do
  declare -A now=()
  while read -r s st; do [ -n "$s" ] && [[ "$s" != *:* ]] && now[$s]=$st; done < <(timeout 15 adb devices </dev/null 2>/dev/null | awk 'NR>1 && NF>=2 {print $1, $2}')
  for s in "${!now[@]}"; do
    case "${now[$s]}" in
      device)
        if [ -z "${known[$s]:-}" ]; then
          m=$(timeout 15 adb -s "$s" shell getprop ro.product.manufacturer </dev/null 2>/dev/null | tr -d '\r')
          case "$m" in Facebook|Meta) known[$s]=1 ;; '') continue ;; *) known[$s]=no; say "$s" "not a Portal, ignored" ;; esac
        fi
        [ "${known[$s]}" = 1 ] || continue
        [ "$(timeout 15 adb -s "$s" shell getprop sys.boot_completed </dev/null 2>/dev/null | tr -d '\r')" = 1 ] || { last[$s]=0; continue; }
        t=$(date +%s); [ $(( t - ${last[$s]:-0} )) -ge 600 ] || continue
        # Safe to repeat: a helper that is already up keeps running.
        out=$(timeout 60 adb -s "$s" shell "content read --uri $URI | sh" </dev/null 2>&1 | tr -d '\r')
        if grep -qiE 'ready|started' <<<"$out"; then last[$s]=$t; good "$s" "helper running"; else poor "$s" "helper did not start: $(tail -1 <<<"$out" | cut -c1-120)"; fi ;;
      unauthorized) [ "${known[$s]:-}" = no ] || poor "$s" "tap Allow on the Portal's screen (tick Always allow)" ;;
      *) [ "${known[$s]:-}" = no ] || poor "$s" "USB state: ${now[$s]}" ;;
    esac
  done
  for s in "${!known[@]}"; do [ "${known[$s]}" = 1 ] && [ -z "${now[$s]:-}" ] && poor "$s" "not found on USB"; done
  sleep 20
done
R
sudo chmod 755 /usr/local/bin/portal-helper.sh
printf 'WEBHOOK=%s\n' "${1:-}" | sudo tee /etc/default/portal-helper >/dev/null
sudo tee /etc/systemd/system/portal-helper.service >/dev/null <<'U'
[Unit]
Description=Keep Kiosk Satellite's update helper running on USB-connected Portals
After=network-online.target
Wants=network-online.target
[Service]
Environment=HOME=/root
EnvironmentFile=-/etc/default/portal-helper
ExecStart=/usr/local/bin/portal-helper.sh
Restart=always
RestartSec=10
[Install]
WantedBy=multi-user.target
U
sudo systemctl daemon-reload; sudo systemctl enable portal-helper; sudo systemctl restart portal-helper
echo "Installed. Plug in the Portal, then tick Always allow and tap Allow on its screen."
echo "Watch it:  journalctl -u portal-helper -f"
