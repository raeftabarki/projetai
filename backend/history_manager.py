import os
import json
from datetime import datetime

HISTORY_FILE = "history.json"

class HistoryManager:
    def __init__(self, history_path: str = HISTORY_FILE):
        self.history_path = history_path
        if not os.path.exists(self.history_path):
            with open(self.history_path, "w", encoding="utf-8") as f:
                json.dump([], f)

    def add_entry(self, filename: str, doc_path: str):
        entry = {
            "filename": filename,
            "doc_path": doc_path,
            "timestamp": datetime.now().isoformat()
        }
        history = self.get_history()
        history.append(entry)
        with open(self.history_path, "w", encoding="utf-8") as f:
            json.dump(history, f, indent=2)

    def get_history(self):
        with open(self.history_path, "r", encoding="utf-8") as f:
            return json.load(f)

    def get_entry(self, filename: str):
        history = self.get_history()
        for entry in history:
            if entry["filename"] == filename:
                return entry
        return None

    def remove_entry(self, filename: str):
        """
        Supprime une entrée de l'historique par nom de fichier
        """
        history = self.get_history()
        new_history = [entry for entry in history if entry.get('filename') != filename]
        with open(self.history_path, "w", encoding="utf-8") as f:
            json.dump(new_history, f, indent=2)
# Exemple d'utilisation
if __name__ == "__main__":
    hm = HistoryManager()
    hm.add_entry("example_code.py", "docs/example_code_doc.md")
    print(hm.get_history())
