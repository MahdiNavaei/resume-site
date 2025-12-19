Write-Host "Starting local server..." -ForegroundColor Green
Write-Host ""
Write-Host "Open your browser and go to: http://localhost:8000" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Cyan
Write-Host ""

# Check if Python is available
if (Get-Command python -ErrorAction SilentlyContinue) {
    python -m http.server 8000
} elseif (Get-Command python3 -ErrorAction SilentlyContinue) {
    python3 -m http.server 8000
} else {
    Write-Host "Python not found. Trying PHP..." -ForegroundColor Yellow
    if (Get-Command php -ErrorAction SilentlyContinue) {
        php -S localhost:8000
    } else {
        Write-Host "Neither Python nor PHP found. Please install Python or use a different method." -ForegroundColor Red
        Write-Host "You can also use VS Code Live Server extension or any other local server." -ForegroundColor Yellow
    }
}

