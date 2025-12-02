# Guide de Déploiement Complet - Laravel + Vue.js

Ce guide détaille les différentes options de déploiement pour votre portfolio Laravel + Vue.js + MySQL.

## Table des Matières

1. [Déploiement Rapide (Recommandé)](#déploiement-rapide)
2. [Configuration GitHub](#configuration-github)
3. [Déploiement Backend Laravel](#déploiement-backend)
4. [Déploiement Frontend Vue.js](#déploiement-frontend)
5. [Configuration DNS](#configuration-dns)
6. [Troubleshooting](#troubleshooting)

---

## Déploiement Rapide

### Option la Plus Simple: Railway + Netlify

**Temps estimé: 15 minutes**

#### Backend sur Railway

1. **Créer un compte Railway**
   - Allez sur [railway.app](https://railway.app)
   - Connectez-vous avec GitHub

2. **Nouveau projet**
   - Cliquez "New Project"
   - Sélectionnez "Deploy from GitHub repo"
   - Choisissez yvanice-portfolio

3. **Ajouter MySQL**
   - Dans votre projet, cliquez "New"
   - Sélectionnez "Database" → "MySQL"
   - Railway génère automatiquement les credentials

4. **Variables d'environnement**
   
   Ajoutez dans Railway:
   
   \`\`\`env
   APP_NAME=Portfolio Marie-Conceptia
   APP_KEY=base64:VOTRE_CLE_ICI
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://votre-app.railway.app
   
   DB_CONNECTION=mysql
   DB_HOST=${{MySQL.MYSQL_HOST}}
   DB_PORT=${{MySQL.MYSQL_PORT}}
   DB_DATABASE=${{MySQL.MYSQL_DATABASE}}
   DB_USERNAME=${{MySQL.MYSQL_USER}}
   DB_PASSWORD=${{MySQL.MYSQL_PASSWORD}}
   
   CONTACT_EMAIL=marie-conceptia.aniambossou@epitech.eu
   MAIL_MAILER=log
   
   FRONTEND_URL=https://votre-site.netlify.app
   \`\`\`

5. **Générer APP_KEY**
   \`\`\`bash
   # Localement
   php artisan key:generate --show
   # Copiez la clé générée dans Railway
   \`\`\`

6. **Déploiement automatique**
   - Railway détecte automatiquement Laravel
   - Chaque push sur main déclenche un déploiement

#### Frontend sur Netlify

1. **Créer un compte Netlify**
   - Allez sur [netlify.com](https://netlify.com)
   - Connectez-vous avec GitHub

2. **Nouveau site**
   - "Add new site" → "Import an existing project"
   - Connectez GitHub et sélectionnez yvanice-portfolio

3. **Configuration build**
   \`\`\`
   Base directory: frontend
   Build command: npm run build
   Publish directory: frontend/dist
   \`\`\`

4. **Configuration redirects**
   
   Créez `frontend/public/_redirects`:
   \`\`\`
   /api/* https://votre-api.railway.app/api/:splat 200
   /* /index.html 200
   \`\`\`

5. **Déploiement**
   - Netlify déploie automatiquement
   - Chaque push sur main redéploie

---

## Configuration GitHub

### Préparer le Repository

\`\`\`bash
# Créer le repository sur GitHub
# Nom : yvanice-portfolio
# Visibilité : Public ou Private

# Initialiser et pousser le code
git init
git add .
git commit -m "Initial commit: Portfolio Laravel + Vue.js"
git branch -M main
git remote add origin https://github.com/yvaniceaniambossou/yvanice-portfolio.git
git push -u origin main
\`\`\`

### Secrets GitHub Actions

Ajoutez ces secrets dans GitHub (Settings → Secrets → Actions):

\`\`\`
NETLIFY_AUTH_TOKEN=votre_token_netlify
NETLIFY_SITE_ID=votre_site_id
\`\`\`

**Obtenir NETLIFY_AUTH_TOKEN:**
1. Netlify → User Settings → Applications
2. "New access token"
3. Copiez le token

**Obtenir NETLIFY_SITE_ID:**
1. Votre site → Site settings
2. Trouvez "Site ID" dans Site information

---

## Déploiement Backend

### Option 1: Railway (Recommandé)

**Avantages:** Simple, MySQL inclus, SSL gratuit, domaine gratuit

**Prix:** Gratuit pour débuter (5$/mois après)

Voir section "Déploiement Rapide" ci-dessus.

### Option 2: Render

**Avantages:** Gratuit, bon pour débuter, SSL automatique

**Prix:** Gratuit avec limitations (serveur sleep après inactivité)

1. **Créer un compte** sur [render.com](https://render.com)

2. **Nouveau Web Service**
   - Connect GitHub repository
   - Name: portfolio-api
   - Root Directory: (laisser vide)
   - Build Command: `composer install --no-dev --optimize-autoloader`
   - Start Command: `php artisan serve --host=0.0.0.0 --port=$PORT`

3. **Ajouter MySQL** 
   
   Render ne propose pas MySQL gratuit. Options:
   - PostgreSQL gratuit (modifier .env DB_CONNECTION=pgsql)
   - MySQL externe (PlanetScale gratuit, Railway, etc.)

4. **Variables d'environnement**
   \`\`\`env
   APP_NAME=Portfolio Marie-Conceptia
   APP_KEY=base64:VOTRE_CLE
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://portfolio-api.onrender.com
   
   DB_CONNECTION=mysql
   DB_HOST=votre-mysql-host
   DB_PORT=3306
   DB_DATABASE=portfolio_db
   DB_USERNAME=votre_user
   DB_PASSWORD=votre_password
   
   CONTACT_EMAIL=marie-conceptia.aniambossou@epitech.eu
   MAIL_MAILER=log
   \`\`\`

### Option 3: Hébergement Partagé (cPanel)

**Avantages:** Pas cher, MySQL inclus

**Configuration:**

1. **Upload via FTP**
   
   Uploadez tout sauf:
   - /vendor (sera régénéré)
   - /node_modules
   - .env

2. **Composer sur cPanel**
   \`\`\`bash
   # Via SSH ou Terminal cPanel
   cd public_html/api
   composer install --optimize-autoloader --no-dev
   \`\`\`

3. **Configuration .env**
   \`\`\`env
   # Utilisez les credentials MySQL de cPanel
   DB_HOST=localhost
   DB_DATABASE=cpanel_portfolio
   DB_USERNAME=cpanel_user
   DB_PASSWORD=votre_password
   \`\`\`

4. **.htaccess dans public**
   ```apache
   <IfModule mod_rewrite.c>
       RewriteEngine On
       RewriteRule ^(.*)$ index.php [L]
   </IfModule>
   \`\`\`

---

## Déploiement Frontend

### Option 1: Netlify (Recommandé)

Voir section "Déploiement Rapide" ci-dessus.

**Configuration avancée netlify.toml:**

\`\`\`toml
[build]
  base = "frontend"
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "https://votre-api.railway.app/api/:splat"
  status = 200
  force = true

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
\`\`\`

### Option 2: Vercel

1. **Installation CLI**
   \`\`\`bash
   npm i -g vercel
   \`\`\`

2. **Déploiement**
   \`\`\`bash
   cd frontend
   vercel --prod
   \`\`\`

3. **Configuration vercel.json**
   \`\`\`json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "dist",
     "rewrites": [
       {
         "source": "/api/:path*",
         "destination": "https://votre-api.railway.app/api/:path*"
       }
     ]
   }
   \`\`\`

### Option 3: GitHub Pages

1. **Build local**
   \`\`\`bash
   cd frontend
   npm run build
   \`\`\`

2. **Configuration vite.config.js**
   \`\`\`js
   export default defineConfig({
     base: '/yvanice-portfolio/',
     // ... reste de la config
   })
   \`\`\`

3. **Deploy**
   \`\`\`bash
   npm run build
   cd dist
   git init
   git add -A
   git commit -m 'deploy'
   git push -f git@github.com:yvaniceaniambossou/yvanice-portfolio.git main:gh-pages
   \`\`\`

---

## Configuration DNS

### Domaine personnalisé

1. **Acheter un domaine**
   - Namecheap, Google Domains, OVH, etc.
   - Exemple: marie-conceptia.com

2. **Configuration DNS**
   
   **Pour Netlify:**
   \`\`\`
   Type    Name        Value
   A       @           75.2.60.5
   CNAME   www         votre-site.netlify.app
   \`\`\`
   
   **Pour Railway:**
   \`\`\`
   Type    Name        Value
   CNAME   api         votre-app.railway.app
   \`\`\`

3. **SSL/HTTPS**
   - Netlify et Railway fournissent SSL gratuit automatiquement
   - Activez "Force HTTPS" dans les paramètres

4. **Résultat final**
   \`\`\`
   Frontend: https://marie-conceptia.com
   API: https://api.marie-conceptia.com
   \`\`\`

---

## Troubleshooting

### Erreur 500 sur l'API

**Solution:**
\`\`\`bash
# Vérifiez les logs
php artisan log:clear

# Cache
php artisan config:clear
php artisan cache:clear

# Permissions
chmod -R 755 storage bootstrap/cache
\`\`\`

### Frontend ne charge pas

**Vérifiez:**
1. Build réussi: `npm run build` sans erreurs
2. API accessible depuis le navigateur
3. CORS configuré dans Laravel (config/cors.php)
4. Proxy configuré dans vite.config.js

### CORS Errors

**Solution dans config/cors.php:**
\`\`\`php
'allowed_origins' => [
    'https://votre-frontend.netlify.app',
    'http://localhost:5173',
    env('FRONTEND_URL')
],
'supports_credentials' => true,
\`\`\`

### Base de données non connectée

**Vérifiez:**
1. Credentials corrects dans .env
2. Base de données créée
3. Firewall/IP whitelist (si cloud DB)
4. Test connexion: `php artisan tinker` puis `DB::connection()->getPdo();`

### Email ne s'envoie pas

**Solutions:**

1. **Mode Log (développement)**
   \`\`\`env
   MAIL_MAILER=log
   # Emails sauvegardés dans storage/logs/laravel.log
   \`\`\`

2. **Mailtrap (test)**
   \`\`\`env
   MAIL_MAILER=smtp
   MAIL_HOST=smtp.mailtrap.io
   MAIL_PORT=2525
   MAIL_USERNAME=votre_username
   MAIL_PASSWORD=votre_password
   \`\`\`

3. **Production (Gmail, etc.)**
   \`\`\`env
   MAIL_MAILER=smtp
   MAIL_HOST=smtp.gmail.com
   MAIL_PORT=587
   MAIL_USERNAME=votre@email.com
   MAIL_PASSWORD=app_password
   MAIL_ENCRYPTION=tls
   \`\`\`

---

## Checklist Finale

Avant de mettre en production:

- [ ] Variables d'environnement configurées
- [ ] APP_DEBUG=false en production
- [ ] Base de données accessible
- [ ] SSL/HTTPS activé
- [ ] CORS configuré correctement
- [ ] Test de tous les endpoints API
- [ ] Test du formulaire de contact
- [ ] Test responsive (mobile/desktop)
- [ ] Performances optimisées (images, assets)
- [ ] DNS configuré (si domaine personnalisé)
- [ ] Backup de la base de données configuré

---

## Support

Besoin d'aide? Contactez:
- Email: marie-conceptia.aniambossou@epitech.eu
- GitHub: [@yvaniceaniambossou](https://github.com/yvaniceaniambossou)
- Téléphone: +229 01 41 61 28 28

---

**Temps total estimé:** 30-60 minutes pour un déploiement complet
