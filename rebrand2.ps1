$basePath = "C:\Users\madou\.gemini\antigravity\scratch\batilien\src"
$files = Get-ChildItem -Path $basePath -Recurse -Include "*.tsx","*.ts"

foreach ($file in $files) {
    $content = [System.IO.File]::ReadAllText($file.FullName)
    $changed = $false
    
    if ($content -match "acheteur_pro") {
        $content = $content.Replace("acheteur_pro", "client_pro")
        $changed = $true
    }
    if ($content -match "'acheteur'") {
        $content = $content.Replace("'acheteur'", "'client'")
        $changed = $true
    }
    if ($content -match "'producteur'") {
        $content = $content.Replace("'producteur'", "'artisan'")
        $changed = $true
    }
    if ($content -match "producteur") {
        $content = $content.Replace("/producteur/", "/artisan/")
        $content = $content.Replace("/producteur'", "/artisan'")
        $content = $content.Replace('/producteur"', '/artisan"')
        $changed = $true
    }
    if ($content -match "acheteur") {
        $content = $content.Replace("/acheteur/", "/client/")
        $content = $content.Replace("/acheteur'", "/client'")
        $content = $content.Replace('/acheteur"', '/client"')
        $changed = $true
    }
    
    if ($changed) {
        [System.IO.File]::WriteAllText($file.FullName, $content)
        Write-Host "Fixed: $($file.Name)"
    }
}
Write-Host "Done!"
