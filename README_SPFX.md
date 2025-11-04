# WebParts SharePoint Framework (SPFx) - Thèmes DCMS
## Division Cloud & Managed Services - CHEOPS TECHNOLOGY

---

## 📋 Vue d'ensemble

Cette solution SPFx contient **3 WebParts** personnalisés pour SharePoint 2019 On-Premise :

| WebPart | Fichier | Style | Usage |
|---------|---------|-------|-------|
| **DCMS Centrale** | `DcmsCentraleWebPart.ts` | Sobre, professionnel | Portail principal |
| **Offres** | `OffresWebPart.ts` | Coloré, dynamique | Page catalogue |
| **Une Offre** | `UneOffreWebPart.ts` | Équilibré, informatif | Pages produit |

---

## 🎯 Pourquoi SPFx plutôt que CSS ?

### Avantages de SPFx
✅ **Méthode officielle Microsoft** pour SharePoint Modern
✅ **Composants réutilisables** avec React
✅ **Isolation des styles** (pas de conflit CSS)
✅ **Déploiement via App Catalog** (propre et versionné)
✅ **Panneau de propriétés** pour configuration utilisateur
✅ **Compatible SharePoint Online + On-Premise**

### Comparaison avec Alternate CSS

| Critère | SPFx WebParts | Alternate CSS |
|---------|---------------|---------------|
| Installation | App Catalog | Style Library |
| Modification | Recompilation | Édition directe |
| Isolation | Scoped CSS | Global CSS |
| Configuration | Panneau propriétés | Édition HTML |
| Maintenance | Versioning Git | Fichiers SharePoint |
| Performance | ✅ Optimal | ⚠️ Charge globale |

---

## 🔧 Prérequis

# install version Node:
C:\DATAS\AI\Projets\Tools\superpowers\superpowers\SRC_STYLE\spfx\NODEJS
```markdown
Installer Node.js 10 dans un dossier séparé

Si tu ne veux pas toucher à ton Node.js principal :

Télécharge manuellement le .zip de Node.js 10.24.x pour Windows ici :
👉 https://nodejs.org/dist/latest-v10.x/

Décompresse-le dans un dossier (ex. C:\nodejs10\).

Dans ton projet SPFx :

Ouvre VS Code.

Dans le terminal intégré, exécute :

set PATH=C:\nodejs10;%PATH%
$env:PATH = "C:\DATAS\AI\Projets\Tools\superpowers\superpowers\SRC_STYLE\spfx\NODEJS\node-v10.24.1-win-x64;" + $env:PATH

node -v


→ Tu utilises Node.js 10 uniquement dans cette session.

Quand tu fermes le terminal, ton système revient à sa version habituelle.

💡 Avantage :
Aucune interférence avec ton Node global.
Inconvénient : il faut penser à faire le set PATH=... à chaque fois.
```

### Environnement de développement

1. **Node.js** version 6.x ou 8.x (SharePoint 2019 compatible)
   ```bash
   node --version  # Doit afficher v6.x ou v8.x
   ```

2. **Yeoman et générateur SPFx**
   ```bash
   npm install -g yo gulp
   npm install -g @microsoft/generator-sharepoint@1.4.1
   ```


3. **IDE recommandé**
   - **Visual Studio Code** (gratuit)
   - Extensions :
     - ESLint
     - TSLint
     - SharePoint Framework Snippets

### Environnement SharePoint

- ✅ SharePoint Server 2019 Enterprise
- ✅ Accès Administrateur de collection de sites
- ✅ App Catalog configuré

---

## 🚀 Installation et déploiement

### Étape 1 : Cloner ou télécharger le projet

```bash
# Si vous avez Git
cd C:\DATAS\AI\Projets\Tools\superpowers\superpowers\SRC_STYLE
cd spfx
PS C:\DATAS\AI\Projets\Tools\superpowers\superpowers\SRC_STYLE\spfx\NODEJS> .\use-node10.ps1
npm install gulp --save-dev
npm install -g gulp-cli

# Ou télécharger manuellement le dossier spfx/
```

### Étape 2 : Installer les dépendances

```bash
nvm install 10.24.1
nvm use 10.24.1
node -v
npm install
nvm use 22.15.0
```

**⏱️ Temps estimé** : 5-10 minutes

### Étape 3 : Tester en local (Workbench)

```bash
gulp serve
```

- Le navigateur s'ouvre automatiquement sur `https://localhost:4321/temp/workbench.html`
- Ajoutez un WebPart via le bouton **+**
- Testez les 3 WebParts

**🔧 Dépannage** :
```bash
# Si erreur de certificat HTTPS
gulp trust-dev-cert
```

### Étape 4 : Compiler pour production

```bash
npm run package
```

Cette commande :
1. Compile TypeScript → JavaScript
2. Minifie les fichiers
3. Crée le package `.sppkg` dans `sharepoint/solution/`

**📦 Fichier généré** : `dcms-themes-webparts.sppkg`

### Étape 5 : Déployer dans SharePoint

#### Via l'interface SharePoint

1. **Accéder à l'App Catalog**
   ```
   https://votre-sharepoint.com/sites/appcatalog/AppCatalog/Forms/AllItems.aspx
   ```

2. **Télécharger le package**
   - Glissez-déposez `dcms-themes-webparts.sppkg`
   - Cliquez sur **Déployer**
   - Cochez ☑️ "Rendre cette solution disponible à tous les sites de l'organisation"
   - Cliquez sur **Déployer**

3. **Activer sur votre site**
   - Accédez à votre site SharePoint
   - ⚙️ Paramètres > **Contenu du site** > **Nouvelle** > **Application**
   - Cherchez "DCMS Themes WebParts"
   - Cliquez sur **Ajouter**

#### Via PowerShell (automatisé)

```powershell
# Se connecter
Connect-SPOService -Url https://votre-sharepoint-admin.sharepoint.com

# Déployer le package
Add-SPOApp -Path "C:\chemin\vers\dcms-themes-webparts.sppkg" -Overwrite

# Installer sur un site
Install-SPOApp -Identity "dcms-themes-webparts" -Site "https://votre-site.sharepoint.com"
```

### Étape 6 : Utiliser les WebParts

1. **Éditer une page SharePoint**
   - Accédez à votre page
   - Cliquez sur **Modifier**

2. **Ajouter un WebPart**
   - Cliquez sur **+** (Ajouter un WebPart)
   - Cherchez **"DCMS"**
   - Sélectionnez le WebPart souhaité

3. **Configurer le WebPart**
   - Cliquez sur l'icône ✏️ (Modifier)
   - Panneau de droite → Modifiez les propriétés
   - Exemple : Titre, Sous-titre, Mode d'affichage

4. **Publier la page**
   - Cliquez sur **Publier**

---

## 🎨 Personnalisation des WebParts

### WebPart 1 : DCMS Centrale

**Propriétés configurables** :
- `title` : Titre principal (défaut: "Division Cloud & Managed Services")
- `subtitle` : Sous-titre (défaut: "Portail de la DCMS")
- `showNavigation` : Afficher/masquer la grille de navigation (boolean)

**Fichiers à modifier** :
- **TypeScript** : `src/webparts/dcmsCentrale/DcmsCentraleWebPart.ts`
- **Styles** : `src/webparts/dcmsCentrale/DcmsCentraleWebPart.module.scss`

**Exemple de modification - Changer les couleurs** :
```scss
// Dans DcmsCentraleWebPart.module.scss
$dcms-orange: #ff6600; // Nouvelle couleur orange
$dcms-bleu-marine: #002855; // Bleu plus clair
```

---

### WebPart 2 : Offres

**Propriétés configurables** :
- `title` : Titre principal
- `subtitle` : Sous-titre
- `displayMode` : Mode d'affichage (full | cards | gammes)

**Modifier la liste des offres** :
```typescript
// Dans OffresWebPart.ts, méthode _renderOffresGrid()
const offres = [
  { name: 'Nouvelle Offre', desc: 'Description...', badge: 'NEW', url: '/lien' },
  // Ajoutez vos offres ici
];
```

---

### WebPart 3 : Une Offre

**Propriétés configurables** :
- `offreName` : Nom de l'offre (ex: "iCod VM")
- `baseline` : Baseline de l'offre
- `showSLA` : Afficher/masquer la section SLA
- `contactEmail` : Email de contact

**Personnaliser le contenu** :
```typescript
// Dans UneOffreWebPart.ts
private _renderDescription(): string {
  return `
    <div class="${styles.blocInfo}">
      <h3>Votre titre personnalisé</h3>
      <p>Votre contenu...</p>
    </div>`;
}
```

---

## 🔄 Workflow de développement

### 1. Développement local

```bash
# Terminal 1 : Watch mode (recompile automatique)
gulp serve --nobrowser

# Terminal 2 : Tester sur SharePoint Online
# https://votre-tenant.sharepoint.com/_layouts/workbench.aspx
```

### 2. Tester les modifications

- Modifiez le fichier `.ts` ou `.scss`
- Sauvegardez (`Ctrl + S`)
- Le navigateur se rafraîchit automatiquement

### 3. Déboguer

**Dans VS Code** :
- `F12` dans le navigateur → Console
- Ajoutez des `console.log()` dans le code TypeScript

**Erreurs courantes** :
```typescript
// ❌ Mauvais
console.log(this.properties.title);

// ✅ Bon (avec escape pour sécurité)
console.log(escape(this.properties.title));
```

### 4. Recompiler et redéployer

```bash
# Après modifications
npm run package

# Redéployer le .sppkg dans l'App Catalog
# SharePoint détecte automatiquement la nouvelle version
```

---

## 📂 Structure du projet

```
spfx/
├── config/
│   ├── package-solution.json    # Configuration du package
│   ├── serve.json                # Config serveur local
│   └── write-manifests.json      # Manifestes des WebParts
├── src/
│   └── webparts/
│       ├── dcmsCentrale/
│       │   ├── DcmsCentraleWebPart.ts            # Logic TypeScript
│       │   ├── DcmsCentraleWebPart.module.scss   # Styles SCSS
│       │   ├── DcmsCentraleWebPart.manifest.json # Manifeste
│       │   └── loc/                              # Traductions
│       │       ├── fr-fr.js
│       │       ├── en-us.js
│       │       └── mystrings.d.ts
│       ├── offres/
│       │   └── [même structure]
│       └── uneOffre/
│           └── [même structure]
├── sharepoint/
│   └── solution/
│       └── dcms-themes-webparts.sppkg   # Package final
├── package.json                # Dépendances npm
├── tsconfig.json               # Configuration TypeScript
├── gulpfile.js                 # Tâches Gulp
└── README_SPFX.md             # Ce fichier
```

---

## 🛠️ Commandes utiles

| Commande | Description |
|----------|-------------|
| `npm install` | Installer les dépendances |
| `gulp serve` | Lancer le serveur local avec navigateur |
| `gulp serve --nobrowser` | Lancer sans ouvrir le navigateur |
| `gulp bundle` | Compiler sans minifier |
| `gulp bundle --ship` | Compiler pour production |
| `gulp package-solution` | Créer le .sppkg |
| `npm run package` | Bundle + package (raccourci) |
| `gulp clean` | Nettoyer les fichiers compilés |
| `gulp test` | Lancer les tests unitaires |

---

## 🐛 Dépannage

### Problème 1 : `gulp serve` ne fonctionne pas

**Erreur** : `Error: Cannot find module 'gulp'`

**Solution** :
```bash
npm install --save-dev gulp@3.9.1
```

---

### Problème 2 : Certificat HTTPS invalide

**Erreur** : `Your connection is not private`

**Solution** :
```bash
gulp trust-dev-cert
```

Puis redémarrez le navigateur.

---

### Problème 3 : Le WebPart ne s'affiche pas

**Causes possibles** :
- Le package n'est pas déployé dans l'App Catalog
- L'application n'est pas activée sur le site
- Les permissions sont insuffisantes

**Solution** :
```powershell
# Vérifier le statut de l'app
Get-SPOApp -Identity "dcms-themes-webparts"

# Réinstaller si nécessaire
Install-SPOApp -Identity "dcms-themes-webparts" -Site "https://votre-site"
```

---

### Problème 4 : Erreur de compilation TypeScript

**Erreur** : `Cannot find name 'styles'`

**Cause** : Import manquant

**Solution** :
```typescript
// Ajouter en haut du fichier .ts
import styles from './DcmsCentraleWebPart.module.scss';
```

---

### Problème 5 : Les styles ne s'appliquent pas

**Cause** : Cache du navigateur

**Solution** :
1. `Ctrl + Maj + Suppr` → Vider le cache
2. Mode incognito
3. Hard refresh : `Ctrl + F5`

---

## 📚 Documentation officielle

- [SPFx Overview](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/sharepoint-framework-overview)
- [Build your first WebPart](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/web-parts/get-started/build-a-hello-world-web-part)
- [Deploy to SharePoint](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/web-parts/get-started/serve-your-web-part-in-a-sharepoint-page)

---

## 🎓 Formation recommandée

### Pour les débutants
1. **Tutoriel officiel Microsoft** : [SharePoint Framework Tutorial](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/sharepoint-framework-overview)
2. **Cours Pluralsight** : "SharePoint Framework (SPFx) Development" by Andrew Connell

### Pour aller plus loin
- **React dans SPFx** : Créer des composants réutilisables
- **PnP React Controls** : Bibliothèque de composants prêts à l'emploi
- **Application Customizer** : Personnaliser le header/footer SharePoint
- **List Form Customizer** : Personnaliser les formulaires de liste

---

## 💡 Bonnes pratiques

### 1. Versioning
Incrémentez la version dans `config/package-solution.json` à chaque déploiement :
```json
{
  "solution": {
    "version": "1.0.1.0"  // Incrémenter ici
  }
}
```

### 2. Localisation
Ajoutez des traductions pour multilingue :
```javascript
// loc/fr-fr.js
define([], function() {
  return {
    "WelcomeMessage": "Bienvenue"
  }
});

// loc/en-us.js
define([], function() {
  return {
    "WelcomeMessage": "Welcome"
  }
});
```

### 3. Sécurité
Toujours utiliser `escape()` pour éviter les injections XSS :
```typescript
import { escape } from '@microsoft/sp-lodash-subset';

// ❌ Dangereux
html = `<h1>${this.properties.title}</h1>`;

// ✅ Sécurisé
html = `<h1>${escape(this.properties.title)}</h1>`;
```

### 4. Performance
- Minifiez les images avant de les inclure
- Utilisez le lazy loading pour les gros composants
- Évitez les appels API synchrones

---

## 📞 Support

### Contacts
- **Support technique DCMS** : support-dcms@cheops.fr
- **Architecte Technique** : Damien CAMPAN, damien.campan@cheops.fr

### Ressources internes
- Base Documentaire DCMS
- SharePoint DCMS : Formation et tutoriels

---

## 📅 Changelog

### Version 1.0.0 (2025-01-28)
- ✅ Création des 3 WebParts (DCMS Centrale, Offres, Une Offre)
- ✅ Support SharePoint 2019 On-Premise (SPFx 1.4.1)
- ✅ Localisation FR/EN
- ✅ Panneau de propriétés configurable
- ✅ Styles SCSS avec variables
- ✅ Documentation complète

---

**Auteur** : Division Cloud & Managed Services - CHEOPS TECHNOLOGY
**Version** : 1.0.0
**Date** : 2025-01-28
**Compatibilité** : SharePoint Server 2019 Enterprise
