#!/bin/bash

echo "🚀 Déploiement Portfolio Marie-Conceptia"
echo "========================================"

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

# Vérifier si on est dans le bon répertoire
if [ ! -f "composer.json" ]; then
    echo -e "${RED}❌ Erreur: composer.json introuvable${NC}"
    echo "Exécutez ce script depuis la racine du projet"
    exit 1
fi

echo -e "${BLUE}📦 Installation des dépendances backend...${NC}"
composer install --optimize-autoloader --no-dev

echo -e "${BLUE}🔑 Configuration de l'application...${NC}"
if [ ! -f ".env" ]; then
    cp .env.example .env
    php artisan key:generate
    echo -e "${GREEN}✅ Fichier .env créé${NC}"
else
    echo -e "${GREEN}✅ Fichier .env existant${NC}"
fi

echo -e "${BLUE}🗄️  Optimisation Laravel...${NC}"
php artisan config:cache
php artisan route:cache
php artisan view:cache
echo -e "${GREEN}✅ Cache optimisé${NC}"

echo -e "${BLUE}🎨 Build du frontend...${NC}"
cd frontend

if [ ! -d "node_modules" ]; then
    echo "Installation des dépendances npm..."
    npm install
fi

npm run build
echo -e "${GREEN}✅ Frontend buildé${NC}"

cd ..

echo ""
echo -e "${GREEN}🎉 Déploiement terminé!${NC}"
echo ""
echo "Prochaines étapes:"
echo "1. Configurez votre base de données dans .env"
echo "2. Testez l'API: php artisan serve"
echo "3. Configurez votre serveur web (Nginx/Apache)"
echo ""
echo "Pour tester localement:"
echo "  Backend:  php artisan serve (port 8000)"
echo "  Frontend: cd frontend && npm run dev (port 5173)"
