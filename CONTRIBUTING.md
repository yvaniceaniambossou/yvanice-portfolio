# Guide de Contribution

Merci de votre intérêt pour contribuer au portfolio ! Ce document explique comment participer au projet.

## 🚀 Démarrage Rapide

1. Forkez le repository
2. Clonez votre fork : `git clone https://github.com/VOTRE_USERNAME/yvanice-portfolio.git`
3. Créez une branche : `git checkout -b feature/ma-fonctionnalite`
4. Committez vos changements : `git commit -m "feat: ajouter nouvelle fonctionnalité"`
5. Poussez vers la branche : `git push origin feature/ma-fonctionnalite`
6. Ouvrez une Pull Request

## 📝 Conventions de Code

### Commits

Suivez la convention [Conventional Commits](https://www.conventionalcommits.org/) :

- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation
- `style:` Formatage (ne change pas le code)
- `refactor:` Refactoring
- `test:` Ajout de tests
- `chore:` Maintenance

### Code Style

- **Frontend** : Suivre les règles ESLint configurées
- **Backend** : Suivre PSR-12 pour PHP
- Indentation : 2 espaces
- Pas de trailing whitespace
- Toujours utiliser TypeScript (pas de `any`)

## 🧪 Tests

Assurez-vous que tous les tests passent avant de soumettre :

\`\`\`bash
# Frontend
npm run lint
npm run build

# Backend
cd backend
php artisan test
\`\`\`

## 📄 License

En contribuant, vous acceptez que vos contributions soient sous licence MIT.
\`\`\`
