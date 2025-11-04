# WebParts SharePoint Framework (SPFx) - **1SPX WuppParts**
## Division Cloud & Managed Services

---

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

Vérifie l’installation :
```bash
nvm version
```

✅ Si tu vois une version (ex. `1.1.12`), c’est bon.

---

#### 3️⃣ Installer Node.js pour SharePoint SE
```bash
nvm install 16.20.2
$env:PATH = "C:\Users\adm-t1-fcartier\AppData\Local\nvm\v16.20.2;" + $env:PATH 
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

## 🧯 Dépannage NVM – Erreur proxy, fichier settings.txt vide ou NVM non détecté

### 1️⃣ Fichier `settings.txt` vide ou non configuré

Si `notepad "%APPDATA%\nvm\settings.txt"` est vide, crée-le manuellement avec ce contenu :

```ini
root: C:\DATAS\Logiciels\NVM
path: C:\Program Files\nodejs
arch: 64
proxy: none
node_mirror: https://nodejs.org/dist/
npm_mirror: https://github.com/npm/cli/archive/
```

> Les lignes `node_mirror` et `npm_mirror` doivent impérativement être en **HTTPS**.

---

### 2️⃣ Si NVM ne détecte pas Internet (`proxyconnect tcp: dial tcp: lookup url`)

#### a. Tu es derrière un proxy d’entreprise
Configure le proxy manuellement :
```bash
nvm proxy http://utilisateur:motdepasse@proxy.mondomaine.local:8080
```

Désactive ensuite avec :
```bash
nvm proxy none
```

#### b. Vérifie que `node_mirror` et `npm_mirror` utilisent bien HTTPS
Ces deux lignes sont essentielles pour contourner les blocages HTTP.

---

### 3️⃣ Trouver le bon fichier `settings.txt` (si NVM lit un autre chemin)

Parfois NVM est installé ailleurs que `%APPDATA%\nvm`.  
Vérifie son chemin réel :

```powershell
Get-ChildItem -Path "C:\" -Recurse -Include nvm.exe -ErrorAction SilentlyContinue
```

Tu trouveras un chemin comme :
```
C:\DATAS\Logiciels\NVM\nvm.exe
```

➡️ Le fichier `settings.txt` à modifier est **dans ce dossier**.

Ouvre-le avec :
```bash
notepad "C:\DATAS\Logiciels\NVM\settings.txt"
```
Et assure-toi qu’il contient les lignes HTTPS ci-dessus.

---

### 4️⃣ Si la commande `where nvm` est vide

Cela signifie que **NVM n’est pas dans ton PATH système**.  
Ajoute-le manuellement :

```powershell
setx PATH "$env:PATH;C:\Program Files\nvm"
```

Puis ferme et **relance PowerShell**.

Teste ensuite :
```bash
nvm version
nvm list available
```

✅ Si tout fonctionne, ajoute le dossier `C:\DATAS\Logiciels\NVM` définitivement dans :  
**Panneau de configuration → Système → Paramètres avancés → Variables d’environnement → PATH**.

---

### 5️⃣ En résumé

| Étape | Vérifie / Corrige |
|-------|--------------------|
| 🔍 Localiser NVM | `Get-ChildItem -Path "C:\" -Recurse -Include nvm.exe` |
| 📝 Modifier config | `notepad "<chemin>\settings.txt"` → activer HTTPS |
| ⚙️ Ajouter au PATH | `setx PATH "$env:PATH;<chemin>\NVM"` |
| ✅ Tester | `nvm version` et `nvm list available` |

---

## 🚀 Installation et déploiement

(... contenu inchangé ...)
