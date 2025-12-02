#!/bin/bash

echo "🏠 Configuration environnement local"
echo "====================================="

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Fonction pour vérifier les commandes
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo -e "${YELLOW}⚠️  $1 n'est pas installé${NC}"
        return 1
    else
        echo -e "${GREEN}✅ $1 installé${NC}"
        return 0
    fi
}

echo -e "${BLUE}🔍 Vérification des prérequis...${NC}"
check_command php
check_command composer
check_command node
check_command npm
check_command mysql

echo ""
echo -e "${BLUE}📦 Installation backend...${NC}"
composer install
cp .env.example .env
php artisan key:generate

echo ""
echo -e "${BLUE}🎨 Installation frontend...${NC}"
cd frontend
npm install
cd ..

echo ""
echo -e "${GREEN}✅ Installation terminée!${NC}"
echo ""
echo "Configuration de la base de données:"
echo "1. Créez une base MySQL nommée 'portfolio_db'"
echo "2. Modifiez les credentials dans .env"
echo ""
echo "Démarrer le projet:"
echo "  Terminal 1: php artisan serve"
echo "  Terminal 2: cd frontend && npm run dev"
echo ""
echo "Accédez à: http://localhost:5173"
