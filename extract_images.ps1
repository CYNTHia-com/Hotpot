$contentFile = "C:\Users\Cynthia NGABIRE\.gemini\antigravity\brain\201677b9-60c8-43e2-ba64-f51d5fb0245d\.system_generated\steps\24\content.md"
$outputFile = "c:\Users\Cynthia NGABIRE\Desktop\Hotpot\extracted_urls_utf8.txt"

if (Test-Path $contentFile) {
    Write-Output "Found content.md, starting regex matching..."
    $txt = Get-Content -Path $contentFile -Raw
    $pattern = 'https?://[^\s\"''<>]+?\.(?:png|jpg|jpeg|svg|webp)[^\s\"''<>]*'
    $matches = [regex]::Matches($txt, $pattern)
    Write-Output "Total regex matches: $($matches.Count)"
    $uniqueUrls = $matches | Select-Object -ExpandProperty Value -Unique
    Write-Output "Unique URLs found: $($uniqueUrls.Count)"
    $uniqueUrls | Out-File -FilePath $outputFile -Encoding utf8
    Write-Output "Successfully wrote to $outputFile"
} else {
    Write-Error "Content file not found at $contentFile"
}
