# 5) Reboots the Portal over ADB (Home Assistant only offers "restart app" for a Portal).
param([string]$Ip)
. "$PSScriptRoot\portal-common.ps1"; Start-PortalScript '5-reboot'
if (-not (Connect-Portal $Ip)) { Finish; exit 1 }
Run-Adb @('reboot') | Out-Null
Finish
