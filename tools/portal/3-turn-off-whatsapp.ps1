# 3) Switches off the Portal's built-in WhatsApp app so it stops asking you to reconnect.
#    Also unlink the Portal from your account on your phone: WhatsApp > Settings > Linked devices.
#    Undo with:  adb shell pm enable com.facebook.aloha.app.whatsapp
param([string]$Ip)
. "$PSScriptRoot\portal-common.ps1"; Start-PortalScript '3-turn-off-whatsapp'
$W = 'com.facebook.aloha.app.whatsapp'
if (-not (Connect-Portal $Ip)) { Finish; exit 1 }
Run-Adb @('shell','am','force-stop',$W) | Out-Null
Run-Adb @('shell','pm','disable-user','--user','0',$W) | Out-Null
Run-Adb @('shell','input','keyevent','3') | Out-Null
Log "WhatsApp is switched off. To undo: adb shell pm enable $W"
Finish
