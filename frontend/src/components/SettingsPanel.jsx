import React from 'react';
import { Globe, Sliders } from 'lucide-react';

function SettingsPanel({ settings, onSettingsChange }) {
  const handleLanguageChange = (e) => {
    onSettingsChange({ ...settings, language: e.target.value });
  };

  const handleDetailLevelChange = (e) => {
    onSettingsChange({ ...settings, detailLevel: e.target.value });
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border-2 border-blue-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Sliders className="w-5 h-5 text-blue-500" />
        Paramètres de Génération
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Language Selection */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Globe className="w-4 h-4 text-blue-500" />
            Langue de la documentation
          </label>
          <select
            value={settings.language}
            onChange={handleLanguageChange}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors bg-white"
          >
            <option value="fr">🇫🇷 Français</option>
            <option value="en">🇬🇧 English</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Langue dans laquelle la documentation sera générée
          </p>
        </div>

        {/* Detail Level Selection */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Sliders className="w-4 h-4 text-blue-500" />
            Niveau de détail
          </label>
          <select
            value={settings.detailLevel}
            onChange={handleDetailLevelChange}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors bg-white"
          >
            <option value="basic">📄 Basique - Vue d'ensemble rapide</option>
            <option value="medium">📚 Moyen - Documentation standard</option>
            <option value="advanced">🎓 Avancé - Documentation exhaustive</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Quantité de détails et d'informations incluses
          </p>
        </div>
      </div>

      {/* Info Cards */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="bg-white p-3 rounded-lg border border-blue-200">
          <div className="text-2xl mb-1">📄</div>
          <div className="text-xs font-semibold text-gray-700">Basique</div>
          <div className="text-xs text-gray-500">Résumé général</div>
        </div>
        <div className="bg-white p-3 rounded-lg border border-blue-200">
          <div className="text-2xl mb-1">📚</div>
          <div className="text-xs font-semibold text-gray-700">Moyen</div>
          <div className="text-xs text-gray-500">+ Exemples</div>
        </div>
        <div className="bg-white p-3 rounded-lg border border-blue-200">
          <div className="text-2xl mb-1">🎓</div>
          <div className="text-xs font-semibold text-gray-700">Avancé</div>
          <div className="text-xs text-gray-500">+ Architecture</div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPanel;
