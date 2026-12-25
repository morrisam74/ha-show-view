# 1) Installs (or updates) the latest Kiosk Satellite on a Meta Portal (tested on the Portal Go, Android 10) over USB,
#    grants its permissions (including installing its own updates), opens it, and turns on Wi-Fi ADB until the next reboot.
param([string]$Ip)
. "$PSScriptRoot\portal-common.ps1"; Start-PortalScript '1-install-kiosk-satellite'
if (-not (Connect-Portal $Ip)) { Finish; exit 1 }
$model = (Run-Adb @('shell','getprop','ro.product.model')).Trim()
$abis = (Run-Adb @('shell','getprop','ro.product.cpu.abilist')).Trim()
Run-Adb @('shell','getprop','ro.build.version.release') | Out-Null
try {
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $rel = Invoke-RestMethod -Uri 'https://api.github.com/repos/jxlarrea/kiosk-satellite/releases/latest' -Headers @{ 'User-Agent' = 'ha-show-view-portal' }
} catch { Log "Could not reach GitHub: $_"; Finish; exit 1 }
$apks = @($rel.assets | Where-Object { $_.name -like '*.apk' })
$pick = $null
foreach ($abi in ($abis -split ',')) { $pick = $apks | Where-Object { $_.name -like "*.$abi.apk" } | Select-Object -First 1; if ($pick) { break } }
if (-not $pick) { $pick = $apks | Where-Object { $_.name -notmatch 'arm|x86' } | Select-Object -First 1 }
if (-not $pick) { Log 'No Kiosk Satellite APK found in the latest release.'; Finish; exit 1 }
$apk = Join-Path $PSScriptRoot $pick.name
if (-not (Test-Path $apk)) { Log ("Downloading " + $pick.browser_download_url); Invoke-WebRequest -Uri $pick.browser_download_url -OutFile $apk -UseBasicParsing }
Run-Adb @('install','-r','-g',$apk) | Out-Null
# Let Kiosk Satellite install its own updates later (the Portal has no settings screen for "Install unknown apps")
Run-Adb @('shell','appops','set','me.jxl.kiosk_satellite','REQUEST_INSTALL_PACKAGES','allow') | Out-Null
# Meta's package verifier rejects app updates not signed by Meta (INSTALL_FAILED_VERIFICATION_FAILURE); turn it off
Run-Adb @('shell','settings','put','global','package_verifier_enable','0') | Out-Null
Run-Adb @('shell','am','start','-n','me.jxl.kiosk_satellite/.MainActivity') | Out-Null
# Update helper: later updates install without a tap on the screen (until the next reboot)
Run-Adb @('shell','content read --uri content://me.jxl.kiosk_satellite.update-helper/start | sh') | Out-Null
$ipLine = Run-Adb @('shell','ip','-f','inet','addr','show','wlan0')
if ($ipLine -match 'inet (\d+\.\d+\.\d+\.\d+)') { Log "Portal Wi-Fi address: $($Matches[1])  (use it with -Ip for the other scripts)" }
Run-Adb @('tcpip','5555') | Out-Null
Log "Installed Kiosk Satellite $($rel.tag_name) on $model. Next: in Kiosk Satellite, connect to Home Assistant and turn on Settings > Home Launcher, then run 2-make-home-screen."
Finish
