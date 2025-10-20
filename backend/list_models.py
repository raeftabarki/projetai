# This file has been cleared for cleanup purposes.
"""
Script pour lister les modèles Gemini disponibles
"""

import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

print("=" * 60)
print("Liste des modèles Gemini disponibles")
print("=" * 60)

if not GEMINI_API_KEY:
    print("❌ ERREUR: GEMINI_API_KEY non trouvée dans .env")
    exit(1)

try:
    genai.configure(api_key=GEMINI_API_KEY)
    
    print("\n📋 Modèles disponibles:\n")
    for model in genai.list_models():
        if 'generateContent' in model.supported_generation_methods:
            print(f"✅ {model.name}")
    
    print("\n" + "=" * 60)
    
except Exception as e:
    print(f"\n❌ ERREUR: {str(e)}")
    print("\n💡 La clé API est probablement invalide ou expirée.")
    print("   Obtenez une nouvelle clé gratuite:")
    print("   https://makersuite.google.com/app/apikey")
    print("=" * 60)
