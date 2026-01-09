# Emotion Music Recommender - Start All Services
# Run this script to start all 3 services at once

Write-Host "🎵 Starting Emotion Music Recommender..." -ForegroundColor Cyan
Write-Host ""

# Start Backend (Terminal 1)
Write-Host "Starting Backend Server on port 5000..." -ForegroundColor Green
Start-Process pwsh -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; npm start"
Start-Sleep -Seconds 2

# Start AI Service (Terminal 2)
Write-Host "Starting AI Service on port 8000..." -ForegroundColor Yellow
Start-Process pwsh -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\ai-service'; python main.py"
Start-Sleep -Seconds 2

# Start Frontend (Terminal 3)
Write-Host "Starting Frontend on port 3000..." -ForegroundColor Magenta
Start-Process pwsh -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; npm start"

Write-Host ""
Write-Host "✅ All services starting in separate terminals!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Access your app at: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Services:" -ForegroundColor White
Write-Host "  - Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "  - Backend API: http://localhost:5000" -ForegroundColor White
Write-Host "  - AI Service: http://localhost:8000" -ForegroundColor White
