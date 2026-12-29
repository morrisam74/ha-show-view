# 4) Checks (or turns on) Wi-Fi ADB so later changes can be made without the USB cable.
#    The Portal turns Wi-Fi ADB off again when it reboots; plug the cable in and run this to turn it back on.
param([string]$Ip)
. "$PSScriptRoot\portal-common.ps1"; Start-PortalScript '4-wifi-adb'
if ((Connect-Portal $Ip) -and $env:ANDROID_SERIAL -notmatch ':\d+$') {
  $ipLine = Run-Adb @('shell','ip','-f','inet','addr','show','wlan0'); if ($ipLine -match 'inet (\d+\.\d+\.\d+\.\d+)') { $Ip = $Matches[1] }
  Run-Adb @('tcpip','5555') | Out-Null; Start-Sleep 4; Run-Adb @('wait-for-device') | Out-Null
  # Turning on Wi-Fi ADB restarts ADB, which can stop the update helper, so start it again
  Run-Adb @('shell','content read --uri content://me.jxl.kiosk_satellite.update-helper/start | sh') | Out-Null
}
if (-not $Ip) { Log 'Pass the Portal address: 4-wifi-adb.cmd -Ip 192.168.x.x (or plug in USB).'; Finish; exit 1 }
Run-Adb @('connect', "$($Ip):5555") | Out-Null; Start-Sleep 2
$d = Run-Adb @('devices','-l')
if ($d -match [regex]::Escape("$($Ip):5555") + '\s+device') { Log "WIFI_ADB_OK on $($Ip):5555" } else { Log 'WIFI_ADB_FAILED: plug in the USB cable and run this again.' }
Finish
