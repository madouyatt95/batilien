$basePath = "C:\Users\madou\.gemini\antigravity\scratch\batilien\src"
$files = Get-ChildItem -Path $basePath -Recurse -Include "*.tsx","*.ts","*.css"

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    if ($content -match 'agrilien|AgriLien|/acheteur/|/producteur/|AgriLienLogo') {
        $content = $content -replace '/acheteur/', '/client/'
        $content = $content -replace '/producteur/', '/artisan/'
        $content = $content -replace 'agrilien', 'batilien'
        $content = $content -replace 'AgriLien', 'BâtiLien'
        $content = $content -replace 'AgriLienLogo', 'BâtiLienLogo'
        Set-Content $file.FullName -Value $content -Encoding UTF8 -NoNewline
        Write-Host "Updated: $($file.Name)"
    }
}
Write-Host "Done!"
