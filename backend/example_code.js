// File cleared for cleanup purposes.
/**
 * Exemple de code JavaScript à documenter
 * Système de gestion de tâches
 */

// example_code.js

class TaskManager {
  /**
   * Gestionnaire de tâches pour une application de productivité
   * @param {string} userId - Identifiant de l'utilisateur
   */
  constructor(userId) {
    this.userId = userId;
    this.tasks = [];
    this.nextId = 1;
  }

  /**
   * Ajoute une nouvelle tâche
   * @param {string} title - Titre de la tâche
   * @param {string} description - Description de la tâche
   * @param {string} priority - Priorité (low, medium, high)
   * @returns {Object} La tâche créée
   * @throws {Error} Si le titre est vide
   */
  addTask(title, description, priority = 'medium') {
    if (!title || title.trim() === '') {
      throw new Error('Le titre de la tâche est obligatoire');
    }

    const task = {
      id: this.nextId++,
      title: title.trim(),
      description: description || '',
      priority: priority,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.tasks.push(task);
    return task;
  }

  /**
   * Marque une tâche comme complétée
   * @param {number} taskId - ID de la tâche
   * @returns {boolean} True si la tâche a été complétée
   */
  completeTask(taskId) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = true;
      task.updatedAt = new Date();
      return true;
    }
    return false;
  }

  /**
   * Récupère les tâches filtrées
   * @param {Object} filters - Filtres à appliquer
   * @param {boolean} filters.completed - Filtrer par statut
   * @param {string} filters.priority - Filtrer par priorité
   * @returns {Array} Liste des tâches filtrées
   */
  getTasks(filters = {}) {
    let result = [...this.tasks];

    if (filters.completed !== undefined) {
      result = result.filter(t => t.completed === filters.completed);
    }

    if (filters.priority) {
      result = result.filter(t => t.priority === filters.priority);
    }

    return result;
  }

  /**
   * Supprime une tâche
   * @param {number} taskId - ID de la tâche à supprimer
   * @returns {boolean} True si supprimée
   */
  deleteTask(taskId) {
    const index = this.tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Obtient des statistiques sur les tâches
   * @returns {Object} Statistiques
   */
  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;
    const pending = total - completed;
    
    const byPriority = {
      high: this.tasks.filter(t => t.priority === 'high').length,
      medium: this.tasks.filter(t => t.priority === 'medium').length,
      low: this.tasks.filter(t => t.priority === 'low').length
    };

    return {
      total,
      completed,
      pending,
      completionRate: total > 0 ? (completed / total * 100).toFixed(2) : 0,
      byPriority
    };
  }
}

/**
 * Exporte les tâches au format JSON
 * @param {TaskManager} taskManager - Instance du gestionnaire
 * @returns {string} JSON des tâches
 */
function exportToJSON(taskManager) {
  return JSON.stringify(taskManager.tasks, null, 2);
}

/**
 * Importe des tâches depuis JSON
 * @param {TaskManager} taskManager - Instance du gestionnaire
 * @param {string} jsonData - Données JSON
 * @returns {number} Nombre de tâches importées
 */
function importFromJSON(taskManager, jsonData) {
  try {
    const tasks = JSON.parse(jsonData);
    let count = 0;
    
    tasks.forEach(task => {
      taskManager.tasks.push({
        ...task,
        createdAt: new Date(task.createdAt),
        updatedAt: new Date(task.updatedAt)
      });
      count++;
    });
    
    return count;
  } catch (error) {
    throw new Error('Format JSON invalide');
  }
}

// Exemple d'utilisation
const manager = new TaskManager('user123');

// Ajouter des tâches
manager.addTask('Apprendre React', 'Suivre le tutoriel officiel', 'high');
manager.addTask('Faire les courses', 'Lait, pain, fruits', 'low');
manager.addTask('Réunion équipe', 'Daily standup à 10h', 'medium');

// Compléter une tâche
manager.completeTask(1);

// Obtenir les statistiques
const stats = manager.getStats();
console.log('Statistiques:', stats);

// Exporter
const json = exportToJSON(manager);
console.log('Export:', json);

export { TaskManager, exportToJSON, importFromJSON };
