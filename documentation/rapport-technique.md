# Rapport technique synthétique – Code to Doc Generator

## 1. Architecture globale

**Frontend (React + Tailwind CSS)**

- Upload de fichiers, génération de documentation/tests, historique, gestion CRUD des fichiers, paramètres (langue, niveau de détail).
- Communication avec le backend via axios (API REST).

**Backend (Python + FastAPI)**

- Modules principaux :
  - `ai_generator.py` : Génération de documentation/tests via Gemini AI (classe `AIDocGenerator`)
  - `file_manager.py` : CRUD sur les fichiers de code uploadés
  - `history_manager.py` : Historique des générations
- Endpoints : `/api/generate`, `/api/generate-tests`, `/api/code-files`, `/api/history`
- Stockage local des fichiers, docs générées et historique.

**Flux de données**

1. L’utilisateur upload un fichier de code.
2. Il choisit la langue et le niveau de détail.
3. Il clique sur “Générer Documentation”.
4. Le frontend envoie le code et les paramètres au backend (API).
5. Le backend utilise Gemini AI pour générer la documentation (ou les tests).
6. Le résultat est renvoyé au frontend, affiché en Markdown/HTML, et téléchargeable.
7. L’historique et la gestion CRUD des fichiers sont accessibles à tout moment.

**Résumé schématique**

```
[Utilisateur]
     │
     ▼
[Frontend React]  ←→  [Backend FastAPI]  ←→  [Gemini AI]
     │                      │
     ▼                      ▼
[Stockage local]      [Historique, Fichiers, Docs]
```

## 2. Logique IA et communication

- La classe `AIDocGenerator` connecte le backend à Gemini AI via la clé API.
- La méthode `generate_documentation` prend le code, la langue, le niveau de détail, le type de fichier, construit un prompt intelligent et récupère la documentation générée (Markdown + HTML).
- Le frontend communique avec le backend via axios pour toutes les actions (upload, génération, CRUD, historique).

## 3. Fonctionnalités clés et originalité

- Génération automatique de documentation et de tests unitaires par IA (Gemini)
- Support multi-langue, multi-format, multi-langages de code
- CRUD complet sur les fichiers de code uploadés (ajouter, renommer, supprimer, lister)
- Historique détaillé des générations, relance possible sur n’importe quel fichier
- Interface moderne, responsive, simple à utiliser

## 4. Pourquoi Gemini ?

- Gemini AI permet une génération automatique, rapide et de haute qualité de documentation et de tests, pour plusieurs langages.

---

_Pour plus de détails ou un schéma visuel, demander à l’équipe._
