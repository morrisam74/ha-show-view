#!/usr/bin/env bash
# Same steps as the Windows scripts, for macOS/Linux:  ./portal.sh install|home|whatsapp-off|wifi|reboot|undo [portal-ip]
set -u
K=me.jxl.kiosk_satellite; W=com.facebook.aloha.app.whatsapp; META=com.facebook.alohaapps.launcher
cmd=${1:-}; ip=${2:-}
command -v adb >/dev/null || { echo "Install Android platform-tools (adb) first."; exit 1; }
connect() { adb devices | grep -q "device$" && return 0; [ -n "$ip" ] && adb connect "$ip:5555" >/dev/null && sleep 2; adb devices | grep -q "device$" || { echo "No Portal found: USB cable in, Settings > Debug > ADB Enabled, tap Allow."; exit 1; }; }
case "$cmd" in
  install) connect
    abi=$(adb shell getprop ro.product.cpu.abi | tr -d '\r')
    url=$(curl -s https://api.github.com/repos/jxlarrea/kiosk-satellite/releases/latest | grep -o "https://[^\"]*\.$abi\.apk" | head -1)
    [ -z "$url" ] && { echo "No APK for $abi"; exit 1; }
    f=$(basename "$url"); [ -f "$f" ] || curl -L -o "$f" "$url"
    adb install -r -g "$f" && adb shell appops set $K REQUEST_INSTALL_PACKAGES allow && adb shell settings put global package_verifier_enable 0 && adb shell am start -n $K/.MainActivity
    adb shell "content read --uri content://me.jxl.kiosk_satellite.update-helper/start | sh"
    adb shell ip -f inet addr show wlan0 | grep -o 'inet [0-9.]*'; adb tcpip 5555 ;;
  home) connect
    adb shell cmd package query-activities --brief -a android.intent.action.MAIN -c android.intent.category.HOME | grep -q $K || { echo "Turn on Kiosk Satellite > Settings > Home Launcher first."; exit 1; }
    adb shell cmd role add-role-holder android.app.role.HOME $K
    adb shell cmd package resolve-activity --brief -a android.intent.action.MAIN -c android.intent.category.HOME; adb shell input keyevent 3 ;;
  whatsapp-off) connect; adb shell am force-stop $W; adb shell pm disable-user --user 0 $W; echo "Undo: adb shell pm enable $W" ;;
  wifi) adb tcpip 5555; sleep 3; [ -n "$ip" ] && adb connect "$ip:5555"; adb devices -l ;;
  reboot) connect; adb reboot ;;
  undo) connect; adb shell cmd role remove-role-holder android.app.role.HOME $K; adb shell pm enable $META; adb shell pm enable $W; adb shell input keyevent 3 ;;
  *) echo "usage: $0 install|home|whatsapp-off|wifi|reboot|undo [portal-ip]"; exit 1 ;;
esac
