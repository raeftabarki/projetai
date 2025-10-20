# This file has been cleared for cleanup purposes.
"""
Exemple de code Python à documenter
Ce fichier sert de test pour le générateur de documentation
"""

class UserManager:
    """
    Gestionnaire d'utilisateurs pour une application web
    """
    
    def __init__(self, database_url: str):
        """
        Initialise le gestionnaire d'utilisateurs
        
        Args:
            database_url: URL de connexion à la base de données
        """
        self.database_url = database_url
        self.users = []
    
    def add_user(self, username: str, email: str, age: int) -> dict:
        """
        Ajoute un nouvel utilisateur au système
        
        Args:
            username: Nom d'utilisateur unique
            email: Adresse email de l'utilisateur
            age: Âge de l'utilisateur
        
        Returns:
            dict: Informations de l'utilisateur créé
        
        Raises:
            ValueError: Si l'utilisateur existe déjà
        """
        if self.find_user(username):
            raise ValueError(f"L'utilisateur {username} existe déjà")
        
        user = {
            'id': len(self.users) + 1,
            'username': username,
            'email': email,
            'age': age,
            'active': True
        }
        self.users.append(user)
        return user
    
    def find_user(self, username: str) -> dict:
        """
        Recherche un utilisateur par son nom
        
        Args:
            username: Nom de l'utilisateur à rechercher
        
        Returns:
            dict: Informations de l'utilisateur ou None si non trouvé
        """
        for user in self.users:
            if user['username'] == username:
                return user
        return None
    
    def delete_user(self, username: str) -> bool:
        """
        Supprime un utilisateur du système
        
        Args:
            username: Nom de l'utilisateur à supprimer
        
        Returns:
            bool: True si supprimé, False sinon
        """
        user = self.find_user(username)
        if user:
            self.users.remove(user)
            return True
        return False
    
    def get_all_users(self, active_only: bool = True) -> list:
        """
        Récupère la liste des utilisateurs
        
        Args:
            active_only: Si True, retourne uniquement les utilisateurs actifs
        
        Returns:
            list: Liste des utilisateurs
        """
        if active_only:
            return [u for u in self.users if u.get('active', False)]
        return self.users


def calculate_average_age(users: list) -> float:
    """
    Calcule l'âge moyen d'une liste d'utilisateurs
    
    Args:
        users: Liste d'utilisateurs avec leur âge
    
    Returns:
        float: Âge moyen arrondi à 2 décimales
    
    Raises:
        ValueError: Si la liste est vide
    """
    if not users:
        raise ValueError("La liste d'utilisateurs est vide")
    
    total_age = sum(user.get('age', 0) for user in users)
    return round(total_age / len(users), 2)


# Exemple d'utilisation
if __name__ == "__main__":
    # Créer un gestionnaire
    manager = UserManager("postgresql://localhost/mydb")
    
    # Ajouter des utilisateurs
    manager.add_user("alice", "alice@example.com", 25)
    manager.add_user("bob", "bob@example.com", 30)
    manager.add_user("charlie", "charlie@example.com", 35)
    
    # Récupérer tous les utilisateurs
    all_users = manager.get_all_users()
    print(f"Nombre d'utilisateurs: {len(all_users)}")
    
    # Calculer l'âge moyen
    avg_age = calculate_average_age(all_users)
    print(f"Âge moyen: {avg_age} ans")
    
    # Rechercher un utilisateur
    user = manager.find_user("alice")
    if user:
        print(f"Utilisateur trouvé: {user['username']} ({user['email']})")
    
    # Supprimer un utilisateur
    deleted = manager.delete_user("bob")
    print(f"Bob supprimé: {deleted}")
