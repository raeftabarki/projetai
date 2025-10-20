import google.generativeai as genai
import os

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

MODEL_NAME = "gemini-2.5-flash"

def generate_unit_tests(code: str, language: str = "python") -> str:
    prompt = f"""
Tu es un assistant expert en Génie Logiciel.
Génère des tests unitaires pour le code suivant en {language}.
Code :
{code}
"""
    model = genai.GenerativeModel(MODEL_NAME)
    response = model.generate_content(prompt)
    return response.text

# Exemple d'utilisation
if __name__ == "__main__":
    with open("example_code.py", "r", encoding="utf-8") as f:
        code = f.read()
    tests = generate_unit_tests(code)
    print(tests)
