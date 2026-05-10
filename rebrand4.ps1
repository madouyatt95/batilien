$basePath = "C:\Users\madou\.gemini\antigravity\scratch\batilien\src"
$files = Get-ChildItem -Path $basePath -Recurse -Include "*.tsx","*.ts"

foreach ($file in $files) {
    $bytes = [System.IO.File]::ReadAllBytes($file.FullName)
    $content = [System.Text.Encoding]::UTF8.GetString($bytes)
    $changed = $false
    
    # Fix any encoding issues with BâtiLienLogo
    if ($content.Contains("BÃ¢tiLienLogo") -or $content.Contains("BâtiLienLogo")) {
        $content = $content.Replace("BÃ¢tiLienLogo", "BatiLienLogo")
        $content = $content.Replace("BâtiLienLogo", "BatiLienLogo")
        $changed = $true
    }
    
    if ($changed) {
        $utf8 = New-Object System.Text.UTF8Encoding($false)
        [System.IO.File]::WriteAllText($file.FullName, $content, $utf8)
        Write-Host "Fixed: $($file.Name)"
    }
}
Write-Host "Done!"
