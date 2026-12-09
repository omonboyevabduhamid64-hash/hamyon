<#
  Hamyon - yangi versiyani chiqarish.
  Telefondagi ilova o'zi "Yangi versiya mavjud" deb ko'rsatadi va bir bosishda yangilanadi.

  Oddiy yangilanish (dizayn, funksiyalar - www/ papkasidagi o'zgarishlar):
    .\release.ps1 -Version 1.2.0 -Notes "Yangi grafik qo'shildi"

  Yangi plagin yoki Android sozlamasi o'zgargan bo'lsa (yangi APK kerak):
    .\release.ps1 -Version 2.0.0 -Notes "..." -Native
#>
param(
  [Parameter(Mandatory = $true)][string]$Version,
  [string]$Notes = "",
  [switch]$Native,
  [string]$Trailer = ""
)
$ErrorActionPreference = 'Continue'  # native buyruqlar $LASTEXITCODE bilan tekshiriladi
Set-Location $PSScriptRoot

$gh = 'C:\Users\HP\AndroidTools\gh\bin\gh.exe'
$env:JAVA_HOME = 'C:\Users\HP\AndroidTools\jdk-21.0.13.1+2'
$env:ANDROID_HOME = 'C:\Users\HP\AndroidTools\sdk'
$utf8 = New-Object System.Text.UTF8Encoding($false)

if ($Version -notmatch '^\d+\.\d+\.\d+$') { throw "Versiya 1.2.3 ko'rinishida bo'lsin" }
$owner = (& $gh api user --jq .login).Trim()
if (-not $owner) { throw "GitHub ga kirilmagan. Avval: gh auth login" }

# 1) Ilova kodidagi versiya va yangilanish manzilini yozish
$appJs = Join-Path $PSScriptRoot 'www\app.js'
$js = [IO.File]::ReadAllText($appJs)
$js = [regex]::Replace($js, "const APP_VERSION = '[^']*'", "const APP_VERSION = '$Version'")
$js = [regex]::Replace($js, "https://github.com/[^/]+/hamyon/releases", "https://github.com/$owner/hamyon/releases")
[IO.File]::WriteAllText($appJs, $js, $utf8)

# 2) Android versiyasi
$gradle = Join-Path $PSScriptRoot 'android\app\build.gradle'
$g = [IO.File]::ReadAllText($gradle)
$code = [int]([regex]::Match($g, 'versionCode (\d+)').Groups[1].Value)
if ($Native) {
  $code++
  $g = [regex]::Replace($g, 'versionCode \d+', "versionCode $code")
  $g = [regex]::Replace($g, 'versionName "[^"]*"', "versionName `"$Version`"")
  [IO.File]::WriteAllText($gradle, $g, $utf8)
}

npx cap sync android
if ($LASTEXITCODE -ne 0) { throw "cap sync xato" }

$dist = Join-Path $PSScriptRoot 'dist'
if (Test-Path $dist) { Remove-Item $dist -Recurse -Force }
New-Item -ItemType Directory $dist | Out-Null
$apkOut = Join-Path (Split-Path $PSScriptRoot -Parent) 'Hamyon.apk'

if ($Native) {
  Push-Location android
  .\gradlew.bat assembleDebug
  if ($LASTEXITCODE -ne 0) { Pop-Location; throw "APK build xato" }
  Pop-Location
  Copy-Item 'android\app\build\outputs\apk\debug\app-debug.apk' $apkOut -Force
}
Copy-Item $apkOut (Join-Path $dist 'Hamyon.apk') -Force

# 3) Yangilanish fayllari
$zipName = "hamyon-$Version.zip"
python -I tools\make_zip.py www (Join-Path $dist $zipName)
if ($LASTEXITCODE -ne 0) { throw "zip xato" }
$base = "https://github.com/$owner/hamyon/releases/download/v$Version"
$latest = [ordered]@{
  version       = $Version
  notes         = $Notes
  url           = "$base/$zipName"
  nativeVersion = $code
  apkUrl        = "$base/Hamyon.apk"
}
[IO.File]::WriteAllText((Join-Path $dist 'latest.json'), ($latest | ConvertTo-Json), $utf8)

# 4) GitHub ga yuborish
git add -A
$notesText = if ($Notes) { $Notes } else { "Hamyon v$Version" }
if ($Trailer) { git commit -q -m "Release v$Version" -m $notesText -m $Trailer }
else { git commit -q -m "Release v$Version" -m $notesText }
git push -q origin HEAD
& $gh release create "v$Version" (Join-Path $dist $zipName) (Join-Path $dist 'latest.json') (Join-Path $dist 'Hamyon.apk') --title "Hamyon v$Version" --notes $notesText --latest
if ($LASTEXITCODE -ne 0) { throw "Release yaratilmadi" }

Write-Host ""
Write-Host "Tayyor! v$Version chiqarildi." -ForegroundColor Green
if ($Native) { Write-Host "Bu APK yangilanishi - telefonda 'APK ni yuklab olish' tugmasi chiqadi." }
else { Write-Host "Telefonda ilovani ochganingizda 'Yangi versiya mavjud' oynasi chiqadi." }
