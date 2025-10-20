"""
AI Documentation Generator
Utilise Google Gemini API pour générer de la documentation
"""

import google.generativeai as genai
import os
from typing import Dict, Optional

class AIDocGenerator:
    def __init__(self, api_key: str):
        """Initialise le générateur avec la clé API Gemini"""
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-2.5-flash')
    
    def generate_documentation(
        self, 
        code: str, 
        language: str = "fr",
        detail_level: str = "medium",
        file_extension: str = "py"
    ) -> Dict[str, str]:
        """
        Génère la documentation pour le code fourni
        
        Args:
            code: Le code source à documenter
            language: Langue de la documentation (fr/en)
            detail_level: Niveau de détail (basic/medium/advanced)
            file_extension: Extension du fichier (.py, .js, etc.)
        
        Returns:
            Dict contenant la documentation en markdown et html
        """
        
        # Déterminer le langage de programmation
        lang_map = {
            "py": "Python",
            "js": "JavaScript",
            "jsx": "React JSX",
            "ts": "TypeScript",
            "tsx": "React TypeScript",
            "java": "Java",
            "cpp": "C++",
            "c": "C",
            "cs": "C#",
            "go": "Go",
            "rb": "Ruby",
            "php": "PHP",
            "swift": "Swift",
            "kt": "Kotlin",
            "rs": "Rust"
        }
        
        programming_language = lang_map.get(file_extension.lower(), "Unknown")
        
        # Définir le niveau de détail
        detail_instructions = {
            "basic": "Fournir une documentation basique avec un résumé général et les fonctions principales.",
            "medium": "Fournir une documentation détaillée avec description, paramètres, retours et exemples.",
            "advanced": "Fournir une documentation exhaustive incluant architecture, patterns, complexité algorithmique, cas limites et bonnes pratiques."
        }
        
        detail_instruction = detail_instructions.get(detail_level, detail_instructions["medium"])
        
        # Langue de la documentation
        lang_instruction = "en français" if language == "fr" else "in English"
        
        # Prompt pour Gemini
        prompt = f"""
Tu es un expert en documentation technique. Analyse le code {programming_language} suivant et génère une documentation technique complète {lang_instruction}.

{detail_instruction}

Structure de la documentation demandée:
1. **Titre et Description**: Nom et objectif du code
2. **Vue d'ensemble**: Résumé de ce que fait le code
3. **Architecture/Structure**: Organisation du code (classes, fonctions, modules)
4. **Détails des fonctions/méthodes**: Pour chaque fonction importante:
   - Description
   - Paramètres (nom, type, description)
   - Valeur de retour
   - Exceptions possibles
5. **Exemples d'utilisation**: Code exemples concrets
6. **Dépendances**: Bibliothèques et imports utilisés
7. **Notes techniques**: Patterns utilisés, bonnes pratiques, points d'attention

Format: Markdown professionnel avec emojis appropriés pour la lisibilité.

CODE À DOCUMENTER:
```{programming_language.lower()}
{code}
```

Génère maintenant la documentation:
"""
        
        try:
            # Génération avec Gemini
            response = self.model.generate_content(prompt)
            markdown_doc = response.text
            
            # Conversion en HTML basique
            html_doc = self._markdown_to_html(markdown_doc)
            
            return {
                "markdown": markdown_doc,
                "html": html_doc,
                "success": True,
                "language": programming_language
            }
            
        except Exception as e:
            return {
                "markdown": f"# Erreur de génération\n\n{str(e)}",
                "html": f"<h1>Erreur de génération</h1><p>{str(e)}</p>",
                "success": False,
                "error": str(e)
            }
    
    def _markdown_to_html(self, markdown_text: str) -> str:
        """Convertit le markdown en HTML avec style"""
        import markdown
        
        # Conversion markdown -> HTML
        html_content = markdown.markdown(
            markdown_text,
            extensions=['fenced_code', 'tables', 'codehilite']
        )
        
        # Template HTML avec styles
        html_template = f"""
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Documentation Technique</title>
    <style>
        body {{
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            max-width: 900px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }}
        .container {{
            background: white;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }}
        h1 {{
            color: #2c3e50;
            border-bottom: 3px solid #3498db;
            padding-bottom: 10px;
        }}
        h2 {{
            color: #34495e;
            margin-top: 30px;
            border-left: 4px solid #3498db;
            padding-left: 15px;
        }}
        h3 {{
            color: #546e7a;
        }}
        code {{
            background-color: #f4f4f4;
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
            font-size: 0.9em;
        }}
        pre {{
            background-color: #2d2d2d;
            color: #f8f8f2;
            padding: 15px;
            border-radius: 5px;
            overflow-x: auto;
        }}
        pre code {{
            background: none;
            color: inherit;
        }}
        table {{
            border-collapse: collapse;
            width: 100%;
            margin: 20px 0;
        }}
        th, td {{
            border: 1px solid #ddd;
            padding: 12px;
            text-align: left;
        }}
        th {{
            background-color: #3498db;
            color: white;
        }}
        blockquote {{
            border-left: 4px solid #3498db;
            margin: 20px 0;
            padding-left: 20px;
            color: #666;
        }}
        .footer {{
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            color: #888;
            font-size: 0.9em;
            text-align: center;
        }}
    </style>
</head>
<body>
    <div class="container">
        {html_content}
        <div class="footer">
            📚 Documentation générée automatiquement par Code to Doc Generator
        </div>
    </div>
</body>
</html>
"""
        return html_template
