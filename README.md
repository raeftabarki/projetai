# 📚 Code to Documentation Generator

<div align="center">

### Transformez automatiquement votre code en documentation technique professionnelle avec l'IA

![React](https://img.shields.io/badge/React-18.2-61dafb?style=for-the-badge&logo=react)
![Python](https://img.shields.io/badge/Python-3.8+-3776ab?style=for-the-badge&logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688?style=for-the-badge&logo=fastapi)
![Tailwind](https://img.shields.io/badge/Tailwind-3.3-38bdf8?style=for-the-badge&logo=tailwindcss)
![Gemini](https://img.shields.io/badge/Google_Gemini-API-4285f4?style=for-the-badge&logo=google)

</div>

---

## 🎯 Valeur Ajoutée

| Avantage                     | Description                                                |
| ---------------------------- | ---------------------------------------------------------- |
| ⏱️ **Gain de temps**         | Plus besoin d'écrire manuellement la documentation         |
| 🔄 **Maintenance facilitée** | Documentation toujours synchronisée avec le code           |
| 👥 **Onboarding rapide**     | Les nouveaux développeurs comprennent rapidement le code   |
| 🌍 **Multi-langages**        | Support de Python, JavaScript, Java, C++, TypeScript, etc. |
| 🎨 **Interface moderne**     | Design professionnel et responsive avec Tailwind CSS       |

## ✨ Fonctionnalités

- ✅ **Upload drag & drop** de fichiers de code
- ✅ **Génération IA** avec Google Gemini (gratuit)
- ✅ **Support multi-langages** (.py, .js, .ts, .tsx, .java, .cpp, .cs, etc.)
- ✅ **Prévisualisation temps réel** Markdown et HTML
- ✅ **Export multi-formats** (.md et .html)
- ✅ **Paramètres personnalisables** (langue FR/EN, niveau de détail)
- ✅ **Coloration syntaxique** du code
- ✅ **100% local** - Vos fichiers restent sur votre machine

### Installation Manuelle

**1. Backend (Terminal 1)**

```powershell
cd backend
pip install -r requirements.txt

# Créer le fichier .env
copy .env.example .env
# Éditer .env et ajouter votre clé API Gemini

python main.py
```

**2. Frontend (Terminal 2)**

```powershell
cd frontend
npm install
npm start
```

## 🔑 Obtenir une Clé API Gemini (100% Gratuit)

1. 🌐 Visitez **https://makersuite.google.com/app/apikey**
2. 🔐 Connectez-vous avec votre compte Google
3. ➕ Cliquez sur **"Create API Key"**
4. 📋 Copiez la clé générée
5. 📝 Collez-la dans `backend/.env` :
   ```
   GEMINI_API_KEY=votre_clé_ici
   ```

## 📖 Utilisation

### Workflow en 4 étapes

```
1️⃣ SÉLECTION          2️⃣ CONFIGURATION        3️⃣ GÉNÉRATION          4️⃣ EXPORT

   📁 Upload            ⚙️ Paramètres           🤖 IA Analyse          💾 Sauvegarde
   votre fichier        - Langue (FR/EN)        votre code             .md ou .html
   de code              - Niveau de détail
```

### Exemple Pratique

1. **Sélectionnez** un fichier (glissez-déposez ou cliquez)
2. **Configurez** (optionnel) :
   - 🌍 Langue : Français ou English
   - 📊 Détail : Basique / Moyen / Avancé
3. **Générez** : Cliquez sur "Générer la Documentation"
4. **Prévisualisez** : Consultez le résultat en Markdown ou HTML
5. **Exportez** : Téléchargez en `.md` ou `.html`

### Fichiers de Test Inclus

Testez immédiatement avec les exemples fournis :

- `backend/example_code.py` - Gestionnaire d'utilisateurs (Python)
- `backend/example_code.js` - Gestionnaire de tâches (JavaScript)

## 🛠️ Stack Technique

### Frontend

- **React 18** - Interface utilisateur
- **Tailwind CSS** - Design moderne
- **React Markdown** - Rendu Markdown
- **Syntax Highlighter** - Coloration du code
- **Lucide Icons** - Icônes élégantes
- **Axios** - Requêtes HTTP

### Backend

- **Python 3.8+** - Langage serveur
- **FastAPI** - Framework web rapide
- **Google Gemini AI** - Génération de documentation
- **Python Markdown** - Conversion MD → HTML
- **Uvicorn** - Serveur ASGI

## 📂 Structure du Projet

```
raef/
├── 📁 backend/
│   ├── main.py                 # 🚀 Serveur API FastAPI
│   ├── ai_generator.py         # 🤖 Moteur IA Gemini
│   ├── requirements.txt        # 📦 Dépendances Python
│   ├── .env.example           # 🔐 Template configuration
│   ├── example_code.py        # 🧪 Exemple Python
│   └── example_code.js        # 🧪 Exemple JavaScript
│
├── 📁 frontend/
│   ├── 📁 src/
│   │   ├── App.jsx            # 🎨 Composant principal
│   │   ├── index.js           # ⚡ Point d'entrée
│   │   ├── index.css          # 💅 Styles Tailwind
│   │   └── 📁 components/
│   │       ├── FileUploader.jsx      # 📤 Upload fichiers
│   │       ├── DocumentPreview.jsx   # 👁️ Prévisualisation
│   │       └── SettingsPanel.jsx     # ⚙️ Configuration
│   ├── 📁 public/
│   ├── package.json           # 📦 Dépendances Node
│   ├── tailwind.config.js     # 🎨 Config Tailwind
│   └── postcss.config.js      # 🔧 Config PostCSS
│
├── README.md                   # 📖 Documentation
├── QUICK_START.md             # 🚀 Guide rapide
├── PROJECT_STRUCTURE.md       # 📋 Structure détaillée
├── install.ps1                # 💿 Script installation
├── start.ps1                  # ▶️ Script lancement
└── .gitignore                 # 🚫 Fichiers ignorés
```

## 🎨 Captures d'Écran

### Interface Principale

- Upload drag & drop intuitif
- Prévisualisation en temps réel
- Export multi-formats

### Génération IA

- Analyse automatique du code
- Documentation structurée
- Exemples d'utilisation inclus

## 🔧 Configuration Avancée

### Niveaux de Détail

| Niveau         | Description              | Contenu                                        |
| -------------- | ------------------------ | ---------------------------------------------- |
| 📄 **Basique** | Vue d'ensemble rapide    | Résumé + fonctions principales                 |
| 📚 **Moyen**   | Documentation standard   | + Paramètres + Exemples                        |
| 🎓 **Avancé**  | Documentation exhaustive | + Architecture + Complexité + Bonnes pratiques |

### Langues Supportées

- 🇫🇷 Français
- 🇬🇧 English

### Formats de Code Supportés

`.py` `.js` `.jsx` `.ts` `.tsx` `.java` `.cpp` `.c` `.cs` `.go` `.rb` `.php` `.swift` `.kt` `.rs` `.html` `.css` `.vue` `.dart`

## 📊 API Backend

### Endpoints Disponibles

| Méthode | Endpoint                      | Description           |
| ------- | ----------------------------- | --------------------- |
| GET     | `/`                           | Informations API      |
| GET     | `/api/health`                 | État du serveur       |
| POST    | `/api/generate`               | Générer documentation |
| GET     | `/api/download/{type}/{file}` | Télécharger fichier   |

### Documentation Interactive

Accédez à la documentation Swagger : **http://localhost:8000/docs**

## 🐛 Dépannage

### ❌ "API non configurée"

**Solution :** Vérifiez que `backend/.env` contient `GEMINI_API_KEY=...`

### ❌ "Cannot connect to backend"

**Solution :** Assurez-vous que le backend tourne sur http://localhost:8000

```powershell
cd backend
python main.py
```

### ❌ "Module not found"

**Solution Backend :**

```powershell
cd backend
pip install -r requirements.txt
```

**Solution Frontend :**

```powershell
cd frontend
npm install
```

### ❌ Port déjà utilisé

**Solution :**

- Backend : Modifiez le port dans `main.py` (ligne `uvicorn.run`)
- Frontend : Créez `.env` dans `frontend/` avec `PORT=3001`

## 🚧 Améliorations Futures

- [ ] Batch processing (plusieurs fichiers simultanément)
- [ ] Thèmes personnalisables (dark mode)
- [ ] Support Hugging Face API (alternative à Gemini)
- [ ] Export PDF
- [ ] Comparaison de versions
- [ ] Gestion des clés API dans l'interface
- [ ] Support des fichiers de grande taille
- [ ] Génération de diagrammes UML
- [ ] Intégration GitHub Actions
#   p r o j e t a i 2  
 