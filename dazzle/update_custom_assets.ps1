$ErrorActionPreference = "Stop"
Set-Location "C:\projects\sispet\dazzle"
& powershell -ExecutionPolicy Bypass -File "C:\projects\sispet\dazzle\build_dazzle_assets.ps1"
Set-Location "C:\projects\sispet"
git add -A -- dazzle/
$diff = @(git diff --cached --name-only -- dazzle/)
if ($diff.Count -gt 0) {
    git commit -m "chore(dazzle): sync additional custom images/videos in dazzle"
    git push -u origin HEAD
    Write-Host "[DONE] Custom assets updated & pushed to GitHub!" -ForegroundColor Green
} else {
    Write-Host "[INFO] No new changes detected in dazzle/." -ForegroundColor Yellow
}