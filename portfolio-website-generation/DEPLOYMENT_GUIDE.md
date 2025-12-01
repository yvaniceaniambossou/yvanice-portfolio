# Guide de Déploiement Complet

Ce guide vous accompagne pas à pas pour déployer le portfolio sur Vercel (frontend) et Render (backend).

## 🎯 Objectif

À la fin de ce guide, vous aurez :
- Un frontend Next.js déployé sur Vercel avec URL personnalisée
- Un backend Laravel déployé sur Render avec base PostgreSQL
- Un pipeline CI/CD automatique via GitHub Actions
- SSL/HTTPS activé automatiquement

## ⏱️ Temps estimé

- Frontend : 10-15 minutes
- Backend : 15-20 minutes
- GitHub Actions : 5 minutes
- **Total : ~30-40 minutes**

---

## 📋 Partie 1 : Préparation

### 1.1 Créer les comptes nécessaires

1. **GitHub** : [github.com/signup](https://github.com/signup) (si pas déjà fait)
2. **Vercel** : [vercel.com/signup](https://vercel.com/signup) (connexion avec GitHub recommandée)
3. **Render** : [render.com/signup](https://render.com/signup) (connexion avec GitHub recommandée)

### 1.2 Préparer le repository GitHub

\`\`\`bash
# Créer le repository sur GitHub
# Nom : yvanice-portfolio
# Visibilité : Public ou Private

# Pousser le code
git init
git add .
git commit -m "Initial commit: Portfolio Marie-Conceptia"
git branch -M main
git remote add origin https://github.com/yvaniceaniambossou/yvanice-portfolio.git
git push -u origin main
\`\`\`

---

## 🌐 Partie 2 : Déploiement Frontend sur Vercel

### 2.1 Import du projet

1. Allez sur [vercel.com/new](https://vercel.com/new)
2. Cliquez sur "Import Git Repository"
3. Sélectionnez `yvanice-portfolio`
4. Cliquez sur "Import"

### 2.2 Configuration du projet

**Configure Project :**
- **Project Name** : `yvanice-portfolio` (ou personnalisé)
- **Framework Preset** : Next.js (détecté automatiquement)
- **Root Directory** : `.` (laisser vide)
- **Build Command** : `npm run build` (par défaut)
- **Output Directory** : `.next` (par défaut)
- **Install Command** : `npm install` (par défaut)

### 2.3 Variables d'environnement

Cliquez sur "Environment Variables" et ajoutez :

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_APP_NAME` | `Marie-Conceptia Portfolio` |
| `NEXT_PUBLIC_API_URL` | `https://portfolio-api.onrender.com/api` (à modifier après backend) |

### 2.4 Déployer

1. Cliquez sur "Deploy"
2. Attendez 2-3 minutes
3. Votre site sera disponible sur `https://yvanice-portfolio.vercel.app`

### 2.5 Configuration du domaine personnalisé (Optionnel)

1. Allez dans Settings → Domains
2. Ajoutez votre domaine : `marie-conceptia.dev` (exemple)
3. Configurez les DNS selon les instructions Vercel
4. SSL sera automatiquement activé

---

## 🔧 Partie 3 : Déploiement Backend sur Render

### 3.1 Créer la base de données PostgreSQL

1. Allez sur [render.com/dashboard](https://dashboard.render.com)
2. Cliquez sur "New +" → "PostgreSQL"
3. Configurez :
   - **Name** : `portfolio-postgres`
   - **Database** : `portfolio`
   - **User** : `portfolio_user` (auto-généré)
   - **Region** : Frankfurt (ou le plus proche)
   - **Plan** : Free
4. Cliquez sur "Create Database"
5. **Notez les informations de connexion** (Internal Database URL)

### 3.2 Créer le Web Service

1. Cliquez sur "New +" → "Web Service"
2. Connectez votre repository GitHub `yvanice-portfolio`
3. Configurez :
   - **Name** : `portfolio-api`
   - **Root Directory** : `backend`
   - **Environment** : Docker
   - **Region** : Frankfurt
   - **Branch** : main
   - **Plan** : Free (ou Starter pour performances)

### 3.3 Variables d'environnement

Ajoutez dans "Environment" :

\`\`\`env
APP_NAME=Portfolio API
APP_ENV=production
APP_DEBUG=false
APP_URL=https://portfolio-api.onrender.com

# Générer une clé : base64:random_string_32_chars
APP_KEY=base64:VOTRE_CLE_GENEREE_ICI

DB_CONNECTION=pgsql
DB_HOST=dpg-xxxxx-a.frankfurt-postgres.render.com
DB_PORT=5432
DB_DATABASE=portfolio
DB_USERNAME=portfolio_user
DB_PASSWORD=VOTRE_PASSWORD_POSTGRES

MAIL_FROM_ADDRESS=marie-conceptia.aniambossou@epitech.eu
MAIL_FROM_NAME=Portfolio

CORS_ALLOWED_ORIGINS=https://yvanice-portfolio.vercel.app,http://localhost:3000
\`\`\`

**Important :** Remplacez `DB_HOST`, `DB_USERNAME`, et `DB_PASSWORD` par les valeurs de votre base PostgreSQL (copiées à l'étape 3.1).

### 3.4 Générer APP_KEY

\`\`\`bash
# Localement
cd backend
php artisan key:generate --show

# Copiez la clé générée (format: base64:xxxxx)
# Collez-la dans la variable APP_KEY sur Render
\`\`\`

### 3.5 Déployer

1. Cliquez sur "Create Web Service"
2. Attendez 5-10 minutes (premier build)
3. Une fois déployé, testez : `https://portfolio-api.onrender.com/api/health`

### 3.6 Exécuter les migrations

Render exécute automatiquement les migrations via le Dockerfile. Si besoin manuel :

1. Allez dans "Shell" dans votre service
2. Exécutez :

\`\`\`bash
php artisan migrate --force
\`\`\`

### 3.7 Mettre à jour l'URL de l'API dans Vercel

1. Retournez sur Vercel → Settings → Environment Variables
2. Modifiez `NEXT_PUBLIC_API_URL` : `https://portfolio-api.onrender.com/api`
3. Allez dans Deployments → Redeploy

---

## 🤖 Partie 4 : CI/CD avec GitHub Actions

### 4.1 Configurer les secrets GitHub

1. Allez sur votre repository GitHub
2. Settings → Secrets and variables → Actions
3. Cliquez sur "New repository secret"

#### Secrets Frontend

| Secret Name | Valeur | Où trouver |
|-------------|--------|------------|
| `VERCEL_TOKEN` | Token API Vercel | [vercel.com/account/tokens](https://vercel.com/account/tokens) |
| `VERCEL_ORG_ID` | ID organisation | Exécuter `vercel link` localement, voir `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | ID projet | Exécuter `vercel link` localement, voir `.vercel/project.json` |

#### Secrets Backend

| Secret Name | Valeur | Où trouver |
|-------------|--------|------------|
| `RENDER_DEPLOY_HOOK_URL` | URL webhook | Render → Settings → Deploy Hook |
| `DOCKERHUB_USERNAME` | Username Docker Hub | Optionnel |
| `DOCKERHUB_TOKEN` | Token Docker Hub | Optionnel |

### 4.2 Obtenir VERCEL_ORG_ID et VERCEL_PROJECT_ID

\`\`\`bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Lier le projet
vercel link

# Les IDs sont dans .vercel/project.json
cat .vercel/project.json
\`\`\`

### 4.3 Créer un Deploy Hook sur Render

1. Allez sur Render → Votre service `portfolio-api`
2. Settings → Deploy Hook
3. Créez un hook nommé "GitHub Actions"
4. Copiez l'URL générée
5. Ajoutez-la comme secret `RENDER_DEPLOY_HOOK_URL` sur GitHub

### 4.4 Tester les workflows

\`\`\`bash
# Faire un changement
echo "# Test CI/CD" >> README.md
git add .
git commit -m "Test: CI/CD workflow"
git push

# Vérifier sur GitHub → Actions
# Les workflows doivent se déclencher automatiquement
\`\`\`

---

## ✅ Partie 5 : Vérification et Tests

### 5.1 Vérifier le Frontend

1. Ouvrez `https://yvanice-portfolio.vercel.app`
2. Vérifiez :
   - [ ] Page d'accueil charge correctement
   - [ ] Animations 3D fonctionnent
   - [ ] Navigation entre sections
   - [ ] Formulaire de contact
   - [ ] Responsive sur mobile

### 5.2 Vérifier le Backend

\`\`\`bash
# Test health check
curl https://portfolio-api.onrender.com/api/health

# Devrait retourner :
{
  "status": "healthy",
  "service": "Portfolio API",
  "version": "1.0.0",
  "timestamp": "..."
}

# Test projets
curl https://portfolio-api.onrender.com/api/projects
\`\`\`

### 5.3 Vérifier les GitHub Actions

1. Allez sur GitHub → Actions
2. Vérifiez que les workflows sont verts ✅
3. Testez un déploiement :

\`\`\`bash
# Modification simple
echo "Test" >> README.md
git add . && git commit -m "Test deploy" && git push

# Surveillez GitHub Actions
# Frontend et Backend doivent se redéployer automatiquement
\`\`\`

---

## 🎉 Partie 6 : Finalisation

### 6.1 Configurer le formulaire de contact

Si vous souhaitez recevoir les emails du formulaire :

1. Ajoutez un service SMTP (Gmail, SendGrid, Mailgun)
2. Configurez les variables dans Render :

\`\`\`env
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=votre.email@gmail.com
MAIL_PASSWORD=votre_mot_de_passe_app
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=votre.email@gmail.com
\`\`\`

### 6.2 Ajouter Google Analytics (Optionnel)

1. Créez un compte Google Analytics
2. Ajoutez le tracking ID dans `app/layout.tsx`

### 6.3 Optimisations SEO

1. Ajoutez un `sitemap.xml`
2. Ajoutez un `robots.txt`
3. Vérifiez les meta tags dans `app/layout.tsx`

---

## 🆘 Troubleshooting Commun

### Frontend ne build pas

\`\`\`bash
# Nettoyer et réinstaller
rm -rf node_modules .next
npm install
npm run build
\`\`\`

### Backend 500 Error

1. Vérifiez les logs sur Render
2. Vérifiez que `APP_KEY` est défini
3. Vérifiez la connexion PostgreSQL
4. Exécutez les migrations

### GitHub Actions échouent

1. Vérifiez tous les secrets sont configurés
2. Vérifiez les permissions des tokens
3. Relancez le workflow manuellement

---

## 📞 Support

Si vous rencontrez des problèmes :

1. Consultez les logs :
   - Vercel : Deployments → Logs
   - Render : Logs tab
   - GitHub Actions : Actions → Workflow run
2. Vérifiez la documentation officielle
3. Contactez le support des plateformes

---

**Félicitations ! Votre portfolio est maintenant en ligne ! 🎉**

URLs à partager :
- Frontend : `https://yvanice-portfolio.vercel.app`
- Backend : `https://portfolio-api.onrender.com`
- Repository : `https://github.com/yvaniceaniambossou/yvanice-portfolio`
\`\`\`
