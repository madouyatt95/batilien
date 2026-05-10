$basePath = "C:\Users\madou\.gemini\antigravity\scratch\batilien\src"
$files = Get-ChildItem -Path $basePath -Recurse -Include "*.tsx","*.ts"

foreach ($file in $files) {
    $content = [System.IO.File]::ReadAllText($file.FullName)
    $changed = $false
    
    if ($content.Contains("batilienLogo")) {
        $content = $content.Replace("import batilienLogo", "import BâtiLienLogo")
        $content = $content.Replace("<batilienLogo", "<BâtiLienLogo")
        $changed = $true
    }
    if ($content.Contains("AgriLienLogo")) {
        $content = $content.Replace("import AgriLienLogo", "import BâtiLienLogo")
        $content = $content.Replace("<AgriLienLogo", "<BâtiLienLogo")
        $changed = $true
    }
    
    if ($changed) {
        [System.IO.File]::WriteAllText($file.FullName, $content)
        Write-Host "Fixed: $($file.FullName)"
    }
}
Write-Host "Done!"
