# WebParts SharePoint Framework (SPFx) - **1SPX WuppParts**
## Division Cloud & Managed Services
s
---
https://chatgpt.com/c/690870e1-cf28-8331-954e-e4447a9ea7fc

## 📋 Vue d’ensemble

Cette solution SPFx contient **1 WebPart personnalisé** pour SharePoint Server Édition d’Abonnement (SE) :

| WebPart | Fichier | Style | Usage |
|----------|----------|--------|--------|
| **1SPX WuppParts** | `WuppPartsWebPart.ts` | Moderne, modulaire | Pages modernes SE |

---

## 🎯 Pourquoi SPFx ?

### Avantages de SPFx
✅ Méthode officielle Microsoft pour SharePoint Modern  
✅ Composants React réutilisables  
✅ Isolation des styles (SCSS modulaires)  
✅ Déploiement via App Catalog SE  
✅ Panneau de propriétés configurable  
✅ Compatible SharePoint Online et SE  

---

## 🔧 Prérequis

### 🧭 Environnement compatible SharePoint SE

| Élément | Version requise |
|----------|----------------|
| **SharePoint Server** | Édition d’Abonnement (SE) |
| **SPFx** | v1.17.4 |
| **Node.js** | v16.20.2 (LTS) |
| **Yeoman** | v4.3+ |
| **Gulp CLI** | v2.3+ |
| **TypeScript** | v4.7+ |
| **React** | v18 |
| **App Catalog** | Activé sur le serveur SE |

---

### 🧩 Installation de NVM (Node Version Manager)

> NVM permet de gérer plusieurs versions de Node.js sur la même machine.  
> Indispensable si tu alternes entre SharePoint 2019 (Node 10) et SharePoint SE (Node 16).

#### 1️⃣ Télécharger NVM pour Windows
🔗 [https://github.com/coreybutler/nvm-windows/releases](https://github.com/coreybutler/nvm-windows/releases)

Télécharge le fichier :  
```
nvm-setup.exe
```

---

#### 2️⃣ Installer NVM

- Exécute `nvm-setup.exe`  
- Accepte les paramètres par défaut :  
  - Dossier NVM : `C:\Program Files\nvm`  
  - Symlink Node.js : `C:\Program Files\nodejs`
  setx PATH "$env:PATH;C:\Program Files\nvm"

Vérifie l’installation :
```bash
nvm version
```

✅ Si tu vois une version (ex. `1.1.12`), c’est bon.

---

#### 3️⃣ Installer Node.js pour SharePoint SE
```bash
nvm install 16.20.2
nvm use 16.20.2
node -v
npm -v
```
✅ Résultat attendu :
```
v16.20.2
8.x.x
```

---

#### 4️⃣ (Optionnel) Installer Node 10 pour SharePoint 2019
```bash
nvm install 10.24.1
nvm use 10.24.1
```

Revenir à SE :
```bash
nvm use 16.20.2
```

---

#### 5️⃣ Vérifier les versions installées
```bash
nvm list
```
Exemple :
```
  * 16.20.2 (Currently using 64-bit executable)
    10.24.1
```

---

#### 6️⃣ Raccourci pratique (PowerShell ou VS Code)
```bash
nvm use 16.20.2 > $null
```
💡 Ajoute cette ligne à ton profil PowerShell (`$PROFILE`) pour automatiser le chargement.

---

## 🚀 Installation et déploiement

### Étape 1 : Cloner ou télécharger le projet
```bash
cd C:\SPFX\1SPX
git clone https://votre-repo/1spx-wuppparts.git
cd 1spx-wuppparts
```

### Étape 2 : Installer les dépendances
```bash
nvm use 16.20.2
npm install -g yo gulp
npm install -g @microsoft/generator-sharepoint@1.17.4
npm install
```

### Étape 3 : Tester en local (Workbench)
```bash
gulp serve
```
Ouvre :
```
https://localhost:4321/temp/workbench.html
```
Ajoute le WebPart **1SPX WuppParts** et vérifie son rendu.

---

### Étape 4 : Compiler pour production
```bash
gulp bundle --ship
gulp package-solution --ship
```
📦 Le package `.sppkg` est généré dans :
```
sharepoint/solution/1spx-wuppparts.sppkg
```

---

### Étape 5 : Déployer dans SharePoint SE

#### Interface graphique
1. Ouvre :
   ```
   https://votre-sharepoint/sites/appcatalog/AppCatalog/Forms/AllItems.aspx
   ```
2. Glisse `1spx-wuppparts.sppkg`
3. Coche ☑️ « Rendre cette solution disponible à tous les sites »
4. Clique sur **Déployer**

#### PowerShell (optionnel)
```powershell
Add-SPSolution -LiteralPath "C:\chemin\1spx-wuppparts.sppkg"
Install-SPSolution -Identity 1spx-wuppparts.wsp -GACDeployment
```

---

## 🎨 Personnalisation du WebPart

**Fichier principal** :  
`src/webparts/wuppParts/WuppPartsWebPart.ts`

Propriétés configurables :
- `title` : Titre principal  
- `description` : Description courte  
- `theme` : Choix du thème (clair/sombre)  

Exemple d’édition du rendu :
```typescript
protected getHtml(): string {
  return `
    <div class="${styles.wuppPart}">
      <h2>${escape(this.properties.title)}</h2>
      <p>${escape(this.properties.description)}</p>
    </div>`;
}
```

---

## 📂 Structure du projet

```
1spx-wuppparts/
├── config/
│   ├── package-solution.json
│   ├── serve.json
│   └── write-manifests.json
├── src/webparts/wuppParts/
│   ├── WuppPartsWebPart.ts
│   ├── WuppPartsWebPart.module.scss
│   ├── WuppPartsWebPart.manifest.json
│   └── loc/
│       ├── fr-fr.js
│       ├── en-us.js
│       └── mystrings.d.ts
├── sharepoint/solution/
│   └── 1spx-wuppparts.sppkg
├── gulpfile.js
├── package.json
└── README_SPFX_SE.md
```

---

## 🛠️ Commandes utiles

| Commande | Description |
|----------|-------------|
| `npm install` | Installe les dépendances |
| `gulp serve` | Lance le serveur local |
| `gulp bundle --ship` | Compile pour production |
| `gulp package-solution --ship` | Crée le package .sppkg |
| `gulp clean` | Nettoie les fichiers compilés |

---

## 🐛 Dépannage

### Erreur : `Cannot find module 'gulp'`
```bash
npm install --save-dev gulp@4.0.2
```

### Erreur : HTTPS non sécurisé
```bash
gulp trust-dev-cert
```

### Le WebPart ne s’affiche pas
- Vérifie que l’application est bien déployée dans l’App Catalog  
- Redémarre IIS si besoin :
  ```bash
  iisreset
  ```

### Erreur TypeScript
```typescript
import styles from './WuppPartsWebPart.module.scss';
```

---

## 📚 Documentation officielle

- [SPFx pour SharePoint SE (v1.17.4)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/set-up-your-development-environment-on-premises-server-subscription)
- [Créer votre premier WebPart SPFx](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/web-parts/get-started/build-a-hello-world-web-part)

---

## 💡 Bonnes pratiques

1. **Versioning**
   ```json
   {
     "solution": {
       "version": "1.0.1.0"
     }
   }
   ```

2. **Localisation**
   ```javascript
   define([], function() {
     return {
       "WelcomeMessage": "Bienvenue dans 1SPX"
     };
   });
   ```

3. **Sécurité**
   Toujours utiliser `escape()` sur les propriétés utilisateur.

4. **Performance**
   - Minifie les images  
   - Utilise `gulp clean` avant packaging  
   - Privilégie React Hooks pour la légèreté  

---

## 📅 Changelog

### Version 1.0.0 (2025-11-03)
- ✅ Création du WebPart **1SPX WuppParts**  
- ✅ Support complet SharePoint SE  
- ✅ Migration SPFx 1.17.4  
- ✅ Support Node 16 via NVM  
- ✅ Documentation complète  

---

**Auteur** : Division Cloud & Managed Services  
**Version** : 1.0.0  
**Date** : 2025-11-03  
**Compatibilité** : SharePoint Server Édition d’Abonnement (SE)
