# Portfolio Marie-Conceptia ANIAMBOSSOU

Portfolio professionnel moderne et immersif présentant les compétences, projets et parcours de Marie-Conceptia ANIAMBOSSOU, Développeuse Data IA.

![Portfolio Preview](./preview.png)

## 🚀 Caractéristiques

- **Design Futuriste** : Interface high-tech inspirée du K-design avec effets glassmorphism
- **Éléments 3D** : Scènes interactives avec React Three Fiber
- **Animations Fluides** : Micro-interactions et transitions avec Framer Motion
- **Responsive** : Optimisé pour tous les appareils
- **SEO Optimisé** : Meta tags et Open Graph configurés
- **Performance** : Images optimisées et lazy loading
- **Backend API** : Laravel REST API avec PostgreSQL
- **CI/CD** : Déploiement automatique avec GitHub Actions

## 🛠️ Technologies

### Frontend
- Next.js 15 (React 19)
- TypeScript
- Tailwind CSS v4
- React Three Fiber (@react-three/fiber)
- Framer Motion
- Lucide Icons

### Backend (Optionnel)
- Laravel 11
- PHP 8.2
- PostgreSQL 15
- Docker & Docker Compose

### DevOps
- GitHub Actions
- Vercel (Frontend)
- Render/Railway/DigitalOcean (Backend)

## 📋 Prérequis

- Node.js 20+
- npm ou yarn
- Docker & Docker Compose (pour le backend)
- Compte Vercel (pour le déploiement frontend)
- Compte Render/Railway (pour le déploiement backend)

## 🚀 Installation Locale

### Frontend

\`\`\`bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Ouvrir http://localhost:3000
\`\`\`

### Backend

\`\`\`bash
cd backend

# Avec Docker
docker-compose up -d
docker-compose exec app php artisan migrate

# Sans Docker
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
\`\`\`

## 📦 Build Production

\`\`\`bash
# Frontend
npm run build
npm run start

# Backend
cd backend
php artisan config:cache
php artisan route:cache
php artisan view:cache
\`\`\`

## 🌐 Déploiement

### 1. Frontend sur Vercel

#### Option A : Via l'interface Vercel (Recommandé)

1. Connectez-vous sur [vercel.com](https://vercel.com)
2. Cliquez sur "Add New Project"
3. Importez le repository `yvanice-portfolio` depuis GitHub
4. Configurez le projet :
   - **Framework Preset** : Next.js
   - **Root Directory** : `.` (racine)
   - **Build Command** : `npm run build`
   - **Output Directory** : `.next`
5. Ajoutez les variables d'environnement :
   - `NEXT_PUBLIC_APP_NAME=Marie-Conceptia Portfolio`
   - `NEXT_PUBLIC_API_URL=https://votre-api.render.com` (si backend)
6. Cliquez sur "Deploy"

#### Option B : Via Vercel CLI

\`\`\`bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel --prod
\`\`\`

#### Option C : Déploiement automatique avec GitHub Actions

Le workflow `.github/workflows/deploy-frontend.yml` déploie automatiquement à chaque push sur `main`.

**Configuration des secrets GitHub :**

1. Allez dans Settings → Secrets and variables → Actions
2. Ajoutez les secrets suivants :
   - `VERCEL_TOKEN` : Token depuis [vercel.com/account/tokens](https://vercel.com/account/tokens)
   - `VERCEL_ORG_ID` : Trouvé dans `.vercel/project.json` après `vercel link`
   - `VERCEL_PROJECT_ID` : Trouvé dans `.vercel/project.json` après `vercel link`

\`\`\`bash
# Lier le projet
vercel link
# Fichier .vercel/project.json créé avec ORG_ID et PROJECT_ID
\`\`\`

### 2. Backend sur Render

#### Configuration Render

1. Connectez-vous sur [render.com](https://render.com)
2. Cliquez sur "New +" → "Web Service"
3. Connectez votre repository GitHub
4. Configurez le service :
   - **Name** : `portfolio-api`
   - **Root Directory** : `backend`
   - **Environment** : Docker
   - **Plan** : Free ou Starter
5. Ajoutez les variables d'environnement (depuis `backend/.env.example`) :
   - `APP_NAME=Portfolio API`
   - `APP_ENV=production`
   - `APP_KEY=` (généré par Laravel)
   - `APP_URL=https://portfolio-api.onrender.com`
   - `DB_CONNECTION=pgsql`
   - `DB_HOST=` (fourni par Render PostgreSQL)
   - `DB_PORT=5432`
   - `DB_DATABASE=portfolio`
   - `DB_USERNAME=` (fourni par Render)
   - `DB_PASSWORD=` (fourni par Render)
6. Créez une base PostgreSQL :
   - Cliquez sur "New +" → "PostgreSQL"
   - Connectez-la au Web Service
7. Déployez

#### Déploiement automatique avec GitHub Actions

Le workflow `.github/workflows/deploy-backend.yml` déclenche le déploiement automatiquement.

**Configuration des secrets GitHub :**

1. `RENDER_DEPLOY_HOOK_URL` : Deploy Hook URL depuis Render Settings
2. `DOCKERHUB_USERNAME` : Nom d'utilisateur Docker Hub (optionnel)
3. `DOCKERHUB_TOKEN` : Token Docker Hub (optionnel)

### 3. Backend sur Railway

\`\`\`bash
# Installer Railway CLI
npm i -g @railway/cli

# Se connecter
railway login

# Créer un nouveau projet
railway init

# Ajouter PostgreSQL
railway add --database postgres

# Déployer
railway up
\`\`\`

### 4. Backend sur DigitalOcean App Platform

1. Connectez-vous sur [digitalocean.com](https://cloud.digitalocean.com)
2. Allez dans "Apps" → "Create App"
3. Connectez votre repository GitHub
4. Configurez l'app :
   - **Source Directory** : `backend`
   - **Dockerfile Path** : `backend/Dockerfile`
5. Ajoutez une base de données PostgreSQL
6. Configurez les variables d'environnement
7. Déployez

## 🔐 Variables d'Environnement

### Frontend (.env.local)

\`\`\`env
NEXT_PUBLIC_APP_NAME="Marie-Conceptia Portfolio"
NEXT_PUBLIC_API_URL=http://localhost:8000/api
\`\`\`

### Backend (backend/.env)

Voir `backend/.env.example` pour la liste complète.

## 📊 Structure du Projet

\`\`\`
yvanice-portfolio/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── deploy-frontend.yml
│       └── deploy-backend.yml
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Hero.tsx
│   ├── Hero3D.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── ProjectCard3D.tsx
│   ├── Skills.tsx
│   ├── Timeline.tsx
│   ├── Contact.tsx
│   ├── Navigation.tsx
│   └── Footer.tsx
├── public/
│   └── images/
├── backend/
│   ├── app/
│   ├── routes/
│   ├── database/
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── nginx/
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
\`\`\`

## 🧪 Tests

\`\`\`bash
# Frontend
npm run lint
npm run build

# Backend
cd backend
php artisan test
\`\`\`

## 📝 Checklist de Déploiement

### Frontend

- [ ] Repository connecté à Vercel
- [ ] Variables d'environnement configurées
- [ ] Build réussi localement
- [ ] Domain personnalisé configuré (optionnel)
- [ ] SSL/HTTPS activé
- [ ] Analytics configuré (optionnel)

### Backend

- [ ] Service créé sur Render/Railway/DigitalOcean
- [ ] Base PostgreSQL créée et connectée
- [ ] Variables d'environnement configurées
- [ ] Migrations exécutées
- [ ] API accessible et fonctionnelle
- [ ] CORS configuré pour le frontend

### GitHub Actions

- [ ] Secrets GitHub configurés (VERCEL_TOKEN, RENDER_DEPLOY_HOOK_URL, etc.)
- [ ] Workflows activés
- [ ] Premier déploiement réussi
- [ ] Tests CI passent

## 🐛 Troubleshooting

### Frontend ne build pas

- Vérifier les versions de Node.js (20+) et npm
- Supprimer `node_modules` et `.next`, réinstaller : `npm ci`
- Vérifier les erreurs TypeScript : `npm run lint`

### Backend ne démarre pas

- Vérifier la connexion PostgreSQL
- Vérifier que `APP_KEY` est généré : `php artisan key:generate`
- Vérifier les permissions : `chmod -R 775 storage bootstrap/cache`
- Vérifier les logs : `docker-compose logs -f`

### Déploiement GitHub Actions échoue

- Vérifier que tous les secrets sont configurés
- Vérifier les permissions du token Vercel
- Vérifier que le Deploy Hook Render est correct

## 👤 Contact

**Marie-Conceptia ANIAMBOSSOU**

- Email : marie-conceptia.aniambossou@epitech.eu
- Téléphone : +229 0141612828
- GitHub : [yvaniceaniambossou](https://github.com/yvaniceaniambossou)
- LinkedIn : [yvaniceaniambossou](https://www.linkedin.com/in/yvaniceaniambossou/)

## 📄 License

MIT License - Libre d'utilisation pour des projets personnels et professionnels.

## 🙏 Remerciements

- Design inspiré par Apple Vision Pro UI, Bruno Simon Portfolio, Obys Agency
- Technologies : Next.js, React Three Fiber, Tailwind CSS, Laravel
- Hébergement : Vercel, Render

---

**Fait avec 💙 au Bénin**
\`\`\`
