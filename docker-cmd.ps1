# Script PowerShell de contrôle Docker pour le projet Bookstore
# Usage: .\docker-cmd.ps1 -Command build|up|down|logs|clean|rebuild

param(
    [Parameter(Mandatory=$false)]
    [string]$Command
)

function Show-Help {
    Write-Host "Usage: .\docker-cmd.ps1 -Command [command]" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Commands:" -ForegroundColor Cyan
    Write-Host "  build      - Construire les images"
    Write-Host "  up         - Démarrer les services"
    Write-Host "  down       - Arrêter les services"
    Write-Host "  restart    - Redémarrer les services"
    Write-Host "  logs       - Voir les logs"
    Write-Host "  logs-f     - Suivre les logs en temps réel"
    Write-Host "  clean      - Arrêter et supprimer volumes"
    Write-Host "  rebuild    - Reconstruire sans cache et démarrer"
    Write-Host "  ps         - Afficher le statut des services"
}

if ([string]::IsNullOrEmpty($Command)) {
    Show-Help
    exit 1
}

switch ($Command) {
    "build" {
        Write-Host "Building Docker images..." -ForegroundColor Green
        docker compose build
        Write-Host "Build completed!" -ForegroundColor Green
    }
    "up" {
        Write-Host "Starting services..." -ForegroundColor Green
        docker compose up -d
        Write-Host "Services started!" -ForegroundColor Green
        Start-Sleep -Seconds 5
        docker compose ps
    }
    "down" {
        Write-Host "Stopping services..." -ForegroundColor Green
        docker compose down
        Write-Host "Services stopped!" -ForegroundColor Green
    }
    "restart" {
        Write-Host "Restarting services..." -ForegroundColor Green
        docker compose restart
        docker compose ps
    }
    "logs" {
        docker compose logs
    }
    "logs-f" {
        docker compose logs -f
    }
    "clean" {
        Write-Host "Stopping and removing all containers and volumes..." -ForegroundColor Yellow
        docker compose down -v
        Write-Host "Cleanup completed!" -ForegroundColor Green
    }
    "rebuild" {
        Write-Host "Rebuilding without cache..." -ForegroundColor Yellow
        docker compose down -v
        docker compose build --no-cache
        docker compose up -d
        Write-Host "Rebuild completed!" -ForegroundColor Green
    }
    "ps" {
        docker compose ps
    }
    default {
        Write-Host "Unknown command: $Command" -ForegroundColor Red
        Show-Help
        exit 1
    }
}
