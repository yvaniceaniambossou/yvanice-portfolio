# Portfolio Backend API

Laravel API backend pour le portfolio de Marie-Conceptia ANIAMBOSSOU.

## Prérequis

- Docker & Docker Compose
- PHP 8.2+ (pour développement local sans Docker)
- Composer
- PostgreSQL 15+

## Installation avec Docker

1. **Cloner le repository**
\`\`\`bash
cd backend
\`\`\`

2. **Configurer les variables d'environnement**
\`\`\`bash
cp .env.example .env
# Éditer .env avec vos configurations
\`\`\`

3. **Démarrer les containers**
\`\`\`bash
docker-compose up -d
\`\`\`

4. **Installer les dépendances**
\`\`\`bash
docker-compose exec app composer install
\`\`\`

5. **Générer la clé d'application**
\`\`\`bash
docker-compose exec app php artisan key:generate
\`\`\`

6. **Exécuter les migrations**
\`\`\`bash
docker-compose exec app php artisan migrate
\`\`\`

L'API sera accessible sur `http://localhost:8000`

## Installation Locale (sans Docker)

\`\`\`bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
\`\`\`

## Endpoints API

### Public

- `GET /api/health` - Vérifier le statut de l'API
- `GET /api/projects` - Liste des projets
- `GET /api/projects/{slug}` - Détails d'un projet
- `POST /api/contact` - Envoyer un message

### Admin (Authentification requise)

- `POST /api/projects` - Créer un projet
- `PUT /api/projects/{id}` - Mettre à jour un projet
- `DELETE /api/projects/{id}` - Supprimer un projet

## Déploiement

### Render

1. Créer un nouveau Web Service sur Render
2. Connecter le repository GitHub
3. Configurer les variables d'environnement
4. Déployer

### Railway

\`\`\`bash
railway login
railway init
railway up
\`\`\`

### DigitalOcean

Utiliser le Dockerfile fourni pour créer une App Platform.

## Tests

\`\`\`bash
php artisan test
\`\`\`

## License

MIT
