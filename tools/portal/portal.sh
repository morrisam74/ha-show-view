#!/usr/bin/env bash
# Same steps as the Windows scripts, for macOS/Linux:  ./portal.sh install|home|whatsapp-off|wifi|reboot|undo [portal-ip]
set -u
K=me.jxl.kiosk_satellite; W=com.facebook.aloha.app.whatsapp; META=com.facebook.alohaapps.launcher
cmd=${1:-}; ip=${2:-}
command -v adb >/dev/null || { echo "Install Android platform-tools (adb) first."; exit 1; }
# USB first, otherwise Wi-Fi ADB on the given address. Picks one device, so other Portals on Wi-Fi ADB are left alone.
connect() {
  unset ANDROID_SERIAL
  usb=$(adb devices | awk '$2=="device" && $1 !~ /:[0-9]+$/ {print $1}')
  [ "$(printf '%s' "$usb" | grep -c .)" -gt 1 ] && { echo "More than one Android device is plugged in by USB. Leave only the Portal plugged in."; exit 1; }
  [ -n "$usb" ] && { export ANDROID_SERIAL="$usb"; return 0; }
  if [ -n "$ip" ]; then
    adb connect "$ip:5555" >/dev/null; sleep 2
    adb devices | awk -v s="$ip:5555" '$1==s && $2=="device" {f=1} END {exit !f}' && { export ANDROID_SERIAL="$ip:5555"; return 0; }
  fi
  echo "No Portal found: USB cable in, Settings > Debug > ADB Enabled, tap Allow."; exit 1
}
# Wi-Fi ADB first, helper second: turning on Wi-Fi ADB restarts ADB, which can stop the helper
wifi_on() { case "$ANDROID_SERIAL" in *:*) ;; *) adb tcpip 5555; sleep 4; adb wait-for-device ;; esac; }
helper() { adb shell "content read --uri content://me.jxl.kiosk_satellite.update-helper/start | sh"; }
sdk() { adb shell getprop ro.build.version.sdk | tr -d '\r'; }
case "$cmd" in
  install) connect
    abi=$(adb shell getprop ro.product.cpu.abi | tr -d '\r')
    url=$(curl -s https://api.github.com/repos/jxlarrea/kiosk-satellite/releases/latest | grep -o "https://[^\"]*\.$abi\.apk" | head -1)
    [ -z "$url" ] && { echo "No APK for $abi"; exit 1; }
    f=$(basename "$url"); [ -f "$f" ] || curl -L -o "$f" "$url"
    adb install -r -g "$f" && adb shell appops set $K REQUEST_INSTALL_PACKAGES allow && adb shell settings put global package_verifier_enable 0 && adb shell am start -n $K/.MainActivity
    for op in SYSTEM_ALERT_WINDOW WRITE_SETTINGS GET_USAGE_STATS; do adb shell appops set $K $op allow; done
    adb shell dumpsys deviceidle whitelist +$K
    adb shell ip -f inet addr show wlan0 | grep -o 'inet [0-9.]*'; wifi_on; helper ;;
  home) connect
    adb shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME | grep -q $K || { echo "Turn on Kiosk Satellite > Settings > Home Launcher first."; exit 1; }
    # Android 9 (first-generation Portal+) has no roles
    if [ "$(sdk)" -ge 29 ]; then adb shell cmd role add-role-holder android.app.role.HOME $K; else adb shell cmd package set-home-activity $K/.HomeAlias; fi
    adb shell cmd package resolve-activity --brief -a android.intent.action.MAIN -c android.intent.category.HOME; adb shell input keyevent 3 ;;
  whatsapp-off) connect; adb shell am force-stop $W; adb shell pm disable-user --user 0 $W; echo "Undo: adb shell pm enable $W" ;;
  wifi) connect; case "$ANDROID_SERIAL" in *:*) ;; *) wifi_on; helper ;; esac; [ -n "$ip" ] && adb connect "$ip:5555"; adb devices -l ;;
  reboot) connect; adb reboot ;;
  undo) connect; adb shell pm enable $META
    if [ "$(sdk)" -ge 29 ]; then adb shell cmd role remove-role-holder android.app.role.HOME $K; else adb shell cmd package set-home-activity $META/com.facebook.aloha.app.home.touch.HomeActivity; fi
    adb shell pm enable $W; adb shell input keyevent 3 ;;
  *) echo "usage: $0 install|home|whatsapp-off|wifi|reboot|undo [portal-ip]"; exit 1 ;;
esac
