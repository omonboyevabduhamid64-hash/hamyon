# Hamyon APK ni qayta build qilish (www/ dagi kod o'zgarganidan keyin ishlating)
$env:JAVA_HOME = "C:\Users\HP\AndroidTools\jdk-21.0.13.1+2"
$env:ANDROID_HOME = "C:\Users\HP\AndroidTools\sdk"
Set-Location $PSScriptRoot
npx cap sync android
Set-Location android
.\gradlew.bat assembleDebug
Copy-Item "app\build\outputs\apk\debug\app-debug.apk" "..\..\Hamyon.apk" -Force
Write-Host "Tayyor: $PSScriptRoot\..\Hamyon.apk"
