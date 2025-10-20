"""
Backend FastAPI pour Code to Documentation Generator
"""

from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from ai_generator import AIDocGenerator
from generate_tests import generate_unit_tests
from history_manager import HistoryManager
from dotenv import load_dotenv
import os
from pathlib import Path

# Charger les variables d'environnement
load_dotenv()

app = FastAPI(
    title="Code to Documentation API",
    description="API pour générer automatiquement de la documentation à partir de code source",
    version="1.0.0"
)

# Configuration CORS pour React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialiser le générateur IA
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    print("ATTENTION: GEMINI_API_KEY non trouvée dans .env")
    print("Créez un fichier .env avec: GEMINI_API_KEY=votre_clé")
    print("Obtenez une clé gratuite: https://makersuite.google.com/app/apikey")

ai_generator = AIDocGenerator(GEMINI_API_KEY) if GEMINI_API_KEY else None

# Dossier pour les fichiers générés
OUTPUT_DIR = Path("generated_docs")
OUTPUT_DIR.mkdir(exist_ok=True)

# Initialiser le gestionnaire d'historique
history_manager = HistoryManager(str(OUTPUT_DIR / "history.json"))

@app.get("/")
async def root():
    """Point d'entrée de l'API"""
    return {
        "message": "Code to Documentation API",
        "status": "running",
        "api_configured": GEMINI_API_KEY is not None,
        "endpoints": {
            "generate": "/api/generate",
            "health": "/api/health"
        }
    }

@app.get("/api/health")
async def health_check():
    """Vérifier l'état de l'API et de la configuration"""
    return {
        "status": "healthy",
        "api_key_configured": GEMINI_API_KEY is not None,
        "output_directory": str(OUTPUT_DIR.absolute())
    }

@app.post("/api/generate")
async def generate_documentation(
    file: UploadFile = File(...),
    language: str = Form("fr"),
    detail_level: str = Form("medium")
):
    """Génère la documentation pour un fichier de code source"""
    if not ai_generator:
        raise HTTPException(
            status_code=500,
            detail="API non configurée. Veuillez ajouter GEMINI_API_KEY dans .env"
        )
    try:
        content = await file.read()
        code = content.decode('utf-8')
        file_extension = Path(file.filename).suffix.lstrip('.')
        result = ai_generator.generate_documentation(
            code=code,
            language=language,
            detail_level=detail_level,
            file_extension=file_extension
        )
        if not result.get("success"):
            raise HTTPException(
                status_code=500,
                detail=f"Erreur de génération: {result.get('error', 'Erreur inconnue')}"
            )
        base_name = Path(file.filename).stem
        md_path = OUTPUT_DIR / f"{base_name}_doc.md"
        with open(md_path, 'w', encoding='utf-8') as f:
            f.write(result["markdown"])
        html_path = OUTPUT_DIR / f"{base_name}_doc.html"
        with open(html_path, 'w', encoding='utf-8') as f:
            f.write(result["html"])
        # Ajout à l'historique
        history_manager.add_entry(file.filename, str(md_path))
        return {
            "success": True,
            "markdown": result["markdown"],
            "html": result["html"],
            "language": result.get("language", "Unknown"),
            "filename": file.filename,
            "files": {
                "markdown": str(md_path),
                "html": str(html_path)
            }
        }
    except UnicodeDecodeError:
        raise HTTPException(
            status_code=400,
            detail="Impossible de lire le fichier. Assurez-vous qu'il s'agit d'un fichier texte."
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erreur serveur: {str(e)}"
        )

@app.post("/api/generate-tests")
async def generate_tests(
    file: UploadFile = File(...),
    language: str = Form("python")
):
    """Génère des tests unitaires pour le code uploadé via IA"""
    try:
        content = await file.read()
        code = content.decode('utf-8')
        tests = generate_unit_tests(code, language)
        base_name = Path(file.filename).stem
        tests_path = OUTPUT_DIR / f"{base_name}_tests.py"
        with open(tests_path, 'w', encoding='utf-8') as f:
            f.write(tests)
        # Ajout à l'historique
        history_manager.add_entry(file.filename, str(tests_path))
        return {
            "success": True,
            "tests": tests,
            "filename": file.filename,
            "file_path": str(tests_path)
        }
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erreur lors de la génération des tests: {str(e)}"
        )

@app.get("/api/history")
async def get_history():
    """Retourne l'historique des fichiers traités et des docs générées"""
    try:
        history = history_manager.get_history()
        return {"success": True, "history": history}
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erreur lors de la récupération de l'historique: {str(e)}"
        )

@app.get("/api/download/{file_type}/{filename}")
async def download_file(file_type: str, filename: str):
    """Télécharger un fichier généré"""
    base_name = Path(filename).stem
    
    if file_type == "markdown":
        file_path = OUTPUT_DIR / f"{base_name}_doc.md"
        media_type = "text/markdown"
    elif file_type == "html":
        file_path = OUTPUT_DIR / f"{base_name}_doc.html"
        media_type = "text/html"
    else:
        raise HTTPException(status_code=400, detail="Type de fichier invalide")
    
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Fichier non trouvé")
    
    return FileResponse(
        path=file_path,
        media_type=media_type,
        filename=file_path.name
    )

@app.delete("/api/code/delete/{filename}")
async def delete_generated_doc(filename: str):
    """Supprime les fichiers générés et met à jour l'historique"""
    base_name = Path(filename).stem
    deleted_files = []
    errors = []
    file_types = [f"{base_name}_doc.md", f"{base_name}_doc.html", f"{base_name}_tests.py"]
    for fname in file_types:
        fpath = OUTPUT_DIR / fname
        if fpath.exists():
            try:
                fpath.unlink()
                deleted_files.append(str(fpath))
            except Exception as e:
                errors.append(f"Erreur suppression {fname}: {str(e)}")
    try:
        history_manager.remove_entry(filename)
    except Exception as e:
        errors.append(f"Erreur suppression historique: {str(e)}")
    if errors:
        raise HTTPException(status_code=500, detail="; ".join(errors))
    return {"success": True, "deleted_files": deleted_files}

if __name__ == "__main__":
    import uvicorn

    print("\n" + "="*60)
    print("Code to Documentation Generator - Backend")
    print("="*60)
    if GEMINI_API_KEY:
        print("API Key configurée")
    else:
        print("API Key manquante - Configurez GEMINI_API_KEY dans .env")
        print("Obtenez une clé gratuite: https://makersuite.google.com/app/apikey")
    print(f"Dossier de sortie: {OUTPUT_DIR.absolute()}")
    print("Serveur démarrant sur: http://localhost:8000")
    print("Documentation API: http://localhost:8000/docs")
    print("="*60 + "\n")

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
