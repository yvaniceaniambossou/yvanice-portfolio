# Portfolio Marie-Conceptia ANIAMBOSSOU

Portfolio professionnel moderne avec design futuriste, animations 3D et sections interactives présentant les compétences, projets et parcours de Marie-Conceptia ANIAMBOSSOU, Développeuse Data IA.

## Stack Technique

### Backend
- **Laravel 11** - Framework PHP
- **MySQL** - Base de données
- **API REST** - Architecture RESTful

### Frontend
- **Vue.js 3** - Framework JavaScript
- **Vite** - Build tool
- **Three.js** - Animations 3D
- **Tailwind CSS** - Framework CSS
- **Typed.js** - Effets de frappe

## Installation Locale

### Prérequis

- PHP >= 8.2
- Composer
- MySQL >= 8.0
- Node.js >= 18
- npm ou pnpm

### Backend Laravel

\`\`\`bash
# Cloner le repository
git clone https://github.com/yvaniceaniambossou/yvanice-portfolio.git
cd yvanice-portfolio

# Installer les dépendances PHP
composer install

# Copier le fichier .env
cp .env.example .env

# Générer la clé d'application
php artisan key:generate

# Créer la base de données MySQL
mysql -u root -p
CREATE DATABASE portfolio_db;
exit;

# Configurer .env avec vos credentials MySQL
# DB_DATABASE=portfolio_db
# DB_USERNAME=root
# DB_PASSWORD=your_password

# Lancer le serveur
php artisan serve
# API disponible sur http://localhost:8000
\`\`\`

### Frontend Vue.js

\`\`\`bash
# Aller dans le dossier frontend
cd frontend

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
# Frontend disponible sur http://localhost:5173

# Build pour production
npm run build
\`\`\`

## Configuration Environnement

### Variables Backend (.env)

\`\`\`env
APP_NAME="Portfolio Marie-Conceptia"
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=portfolio_db
DB_USERNAME=root
DB_PASSWORD=

MAIL_MAILER=log
CONTACT_EMAIL=marie-conceptia.aniambossou@epitech.eu

FRONTEND_URL=http://localhost:5173
SANCTUM_STATEFUL_DOMAINS=localhost:5173
\`\`\`

### Configuration Frontend

Le frontend est configuré pour communiquer avec l'API Laravel via proxy (voir `frontend/vite.config.js`).

## Déploiement

### Option 1: Hébergement Simple (recommandé)

#### Backend sur Railway/Render

1. **Railway** (le plus simple)
   - Créer un compte sur [Railway.app](https://railway.app)
   - Connecter votre repo GitHub
   - Ajouter un service MySQL depuis Railway
   - Déployer automatiquement

2. **Render**
   - Créer un compte sur [Render.com](https://render.com)
   - Nouveau Web Service → Connecter GitHub
   - Build Command: `composer install`
   - Start Command: `php artisan serve --host=0.0.0.0 --port=$PORT`
   - Ajouter une base MySQL depuis Render

#### Frontend sur Netlify

\`\`\`bash
cd frontend
npm run build

# Installer Netlify CLI
npm install -g netlify-cli

# Déployer
netlify deploy --prod --dir=dist
\`\`\`

Ou connecter directement votre repo GitHub à Netlify:
- Build command: `cd frontend && npm run build`
- Publish directory: `frontend/dist`

### Option 2: VPS (DigitalOcean, Linode)

\`\`\`bash
# Sur le serveur
sudo apt update
sudo apt install php8.2 php8.2-fpm php8.2-mysql composer nginx mysql-server nodejs npm

# Cloner et configurer
git clone https://github.com/yvaniceaniambossou/yvanice-portfolio.git
cd yvanice-portfolio
composer install --optimize-autoloader --no-dev
php artisan key:generate
php artisan config:cache
php artisan route:cache

# Frontend
cd frontend
npm install
npm run build

# Configurer Nginx (voir nginx.conf fourni)
\`\`\`

### Option 3: Hébergement Partagé (cPanel)

1. Uploader les fichiers Laravel dans `public_html/api`
2. Configurer `.env` avec les credentials MySQL de cPanel
3. Build frontend localement: `npm run build`
4. Uploader le contenu de `frontend/dist` dans `public_html`
5. Configurer `.htaccess` pour rediriger les appels API

## Scripts Utiles

\`\`\`bash
# Backend
php artisan serve          # Serveur développement
php artisan route:list     # Lister les routes
php artisan config:clear   # Clear cache

# Frontend
npm run dev               # Dev avec hot reload
npm run build            # Build production
npm run preview          # Preview build

# Déploiement rapide
chmod +x quick-start.sh deploy.sh
./quick-start.sh         # Démarrage local rapide
./deploy.sh             # Déploiement production
\`\`\`

## API Endpoints

- `GET /api/projects` - Liste des projets
- `GET /api/projects/{slug}` - Détail d'un projet
- `POST /api/contact` - Envoyer un message
- `GET /api/health` - Health check

## Structure du Projet

\`\`\`
yvanice-portfolio/
├── app/                    # Code Laravel
│   ├── Http/Controllers/   # Controllers API
│   └── Mail/              # Mail templates
├── frontend/              # Application Vue.js
│   ├── src/
│   │   ├── components/   # Composants Vue
│   │   ├── views/        # Pages
│   │   └── router/       # Router Vue
│   ├── public/           # Assets statiques
│   └── dist/            # Build production
├── routes/               # Routes Laravel
├── .github/workflows/    # GitHub Actions CI/CD
├── .env.example         # Configuration exemple
├── deploy.sh           # Script déploiement
├── quick-start.sh      # Script démarrage rapide
└── README.md
\`\`\`

## Personnalisation

### Modifier les Projets

Éditer `app/Http/Controllers/Api/ProjectController.php`

### Changer les Couleurs

Éditer `frontend/src/style.css` et modifier les variables CSS

### Ajouter des Sections

Créer un nouveau composant dans `frontend/src/components/` et l'importer dans `Home.vue`

## Démarrage avec Docker

\`\`\`bash
# Tout démarrer avec Docker
docker-compose up -d

# Arrêter
docker-compose down

# Logs
docker-compose logs -f
\`\`\`

## Support

Pour toute question ou problème:

- Email: marie-conceptia.aniambossou@epitech.eu
- GitHub: [@yvaniceaniambossou](https://github.com/yvaniceaniambossou)
- Téléphone: +229 01 41 61 28 28

## Licence

MIT License - Libre d'utilisation

---

Développé avec ❤️ par Marie-Conceptia ANIAMBOSSOU
