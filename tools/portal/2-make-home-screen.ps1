# 2) Makes Kiosk Satellite the Portal's home screen, so the home button and every boot land on the dashboard
#    instead of Meta's launcher. Turn on Kiosk Satellite > Settings > Home Launcher first (Android 10 only
#    shows its "use as home app" dialog twice; this gives Kiosk Satellite the Home role directly.
#    Android 9, on the first-generation Portal+, has no roles and uses set-home-activity instead).
param([string]$Ip)
. "$PSScriptRoot\portal-common.ps1"; Start-PortalScript '2-make-home-screen'
$K = 'me.jxl.kiosk_satellite'
if (-not (Connect-Portal $Ip)) { Finish; exit 1 }
$homes = Run-Adb @('shell','cmd','package','query-activities','--brief','-a','android.intent.action.MAIN','-c','android.intent.category.HOME')
if ($homes -notmatch [regex]::Escape($K)) { Log "Kiosk Satellite isn't offering itself as a home screen yet. Turn on Settings > Home Launcher in Kiosk Satellite (or its Remote Admin page) and run this again."; Finish; exit 1 }
if ((Get-PortalSdk) -ge 29) { Run-Adb @('shell','cmd','role','add-role-holder','android.app.role.HOME',$K) | Out-Null }
else { Run-Adb @('shell','cmd','package','set-home-activity',"$K/.HomeAlias") | Out-Null }
Start-Sleep 1
$now = Run-Adb @('shell','cmd','package','resolve-activity','--brief','-a','android.intent.action.MAIN','-c','android.intent.category.HOME')
Run-Adb @('shell','input','keyevent','3') | Out-Null
if ($now -match [regex]::Escape($K)) { Log 'Kiosk Satellite is now the home screen.' } else { Log 'The home screen did not change. Copy this log into an issue.' }
Finish
