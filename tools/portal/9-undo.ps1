# 9) Puts Meta's launcher back as the home screen and switches WhatsApp back on (undoes 2 and 3).
#    Kiosk Satellite stays installed; uninstall it from Android settings or with: adb uninstall me.jxl.kiosk_satellite
param([string]$Ip)
. "$PSScriptRoot\portal-common.ps1"; Start-PortalScript '9-undo'
if (-not (Connect-Portal $Ip)) { Finish; exit 1 }
Run-Adb @('shell','cmd','role','remove-role-holder','android.app.role.HOME','me.jxl.kiosk_satellite') | Out-Null
Run-Adb @('shell','pm','enable','com.facebook.alohaapps.launcher') | Out-Null
Run-Adb @('shell','pm','enable','com.facebook.aloha.app.whatsapp') | Out-Null
Run-Adb @('shell','input','keyevent','3') | Out-Null
Finish
