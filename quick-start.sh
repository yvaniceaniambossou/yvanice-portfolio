#!/bin/bash

echo "🚀 Démarrage Rapide Portfolio"
echo "=============================="

# Check if Docker is installed
if command -v docker-compose &> /dev/null; then
    echo "🐳 Docker détecté - Démarrage avec Docker..."
    
    # Copy env files
    [ ! -f .env ] && cp .env.example .env
    [ ! -f frontend/.env ] && cp frontend/.env.example frontend/.env
    
    # Start containers
    docker-compose up -d
    
    echo ""
    echo "✅ Containers démarrés!"
    echo ""
    echo "Frontend: http://localhost:5173"
    echo "API: http://localhost:8000"
    echo ""
    echo "Pour arrêter: docker-compose down"
    
else
    echo "📦 Installation locale..."
    
    # Backend
    echo "Backend Laravel..."
    composer install
    [ ! -f .env ] && cp .env.example .env
    php artisan key:generate
    
    # Frontend
    echo "Frontend Vue.js..."
    cd frontend
    npm install
    [ ! -f .env ] && cp .env.example .env
    cd ..
    
    echo ""
    echo "✅ Installation terminée!"
    echo ""
    echo "Démarrer le projet:"
    echo "  Terminal 1: php artisan serve"
    echo "  Terminal 2: cd frontend && npm run dev"
    echo ""
    echo "Accédez à: http://localhost:5173"
fi
