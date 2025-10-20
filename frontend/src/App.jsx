import React, { useState, useEffect } from 'react';
import { FileText, Download, Settings, Loader, CheckCircle, XCircle, FileCode } from 'lucide-react';
import FileUploader from './components/FileUploader';
import DocumentPreview from './components/DocumentPreview';
import SettingsPanel from './components/SettingsPanel';
import GeneratedDocsPage from './components/GeneratedDocsPage';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [showDocsPage, setShowDocsPage] = useState(false);
  const [documentation, setDocumentation] = useState(null);
  const [unitTests, setUnitTests] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [settings, setSettings] = useState({
    language: 'fr',
    detailLevel: 'medium'
  });
  const [showSettings, setShowSettings] = useState(false);
  const [apiHealth, setApiHealth] = useState(null);
  const [history, setHistory] = useState([]);

  // Vérifier la santé de l'API au démarrage
  useEffect(() => {
    checkApiHealth();
    fetchHistory();
  }, []);

  useEffect(() => {
    fetchHistory();
  }, [documentation, unitTests]);

  const checkApiHealth = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/health`);
      setApiHealth(response.data);
    } catch (err) {
      setApiHealth({ status: 'error', api_key_configured: false });
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/history`);
      setHistory(response.data.history);
    } catch (err) {
      // Optionnel: gestion d'erreur
    }
  };

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setDocumentation(null);
    setUnitTests(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('language', settings.language);
      formData.append('detail_level', settings.detailLevel);
      
      const response = await axios.post(`${API_URL}/api/generate`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setDocumentation(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de la génération de la documentation');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateTests = async () => {
    if (!selectedFile) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      
      const response = await axios.post(`${API_URL}/api/generate-tests`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      setUnitTests(response.data.tests);
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de la génération des tests');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (format) => {
    if (!documentation) return;
    
    const element = document.createElement('a');
    const file = new Blob(
      [format === 'html' ? documentation.html_content : documentation.markdown_content], 
      { type: 'text/plain' }
    );
    element.href = URL.createObjectURL(file);
    element.download = `documentation.${format}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadTests = () => {
    if (!unitTests) return;
    
    const element = document.createElement('a');
    const file = new Blob([unitTests], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'tests_unitaires.py';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-end mb-4">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => setShowDocsPage((v) => !v)}
          >
            {showDocsPage ? 'Retour à l\'accueil' : 'Voir mes documents générés'}
          </button>
        </div>
        {showDocsPage ? (
          <GeneratedDocsPage />
        ) : (
          <>
            {/* Header */}
            <header className="bg-white rounded-2xl shadow-2xl p-8 mb-8 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-xl">
                    <FileCode className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold text-gray-800">
                      Code to Doc Generator
                    </h1>
                    <p className="text-gray-600 mt-2">
                      📚 Transformez votre code en documentation professionnelle avec l'IA
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-3 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Paramètres"
                >
                  <Settings className={`w-6 h-6 text-gray-600 ${showSettings ? 'rotate-90' : ''} transition-transform`} />
                </button>
              </div>

              {/* API Health Status */}
              {apiHealth && (
                <div className={`mt-4 p-3 rounded-lg flex items-center gap-2 ${
                  apiHealth.api_key_configured 
                    ? 'bg-green-50 text-green-700' 
                    : 'bg-yellow-50 text-yellow-700'
                }`}>
                  {apiHealth.api_key_configured ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-medium">API configurée et prête</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5" />
                      <span className="font-medium">
                        ⚠️ API non configurée - Ajoutez GEMINI_API_KEY dans backend/.env
                      </span>
                    </>
                  )}
                </div>
              )}

              {/* Settings Panel */}
              {showSettings && (
                <div className="mt-6 animate-fadeIn">
                  <SettingsPanel settings={settings} onSettingsChange={setSettings} />
                </div>
              )}
            </header>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Panel - Upload & Generate */}
              <div className="space-y-6">
                <FileUploader onFileSelect={handleFileSelect} selectedFile={selectedFile} />

                {/* Generate & Tests Buttons */}
                {selectedFile && (
                  <div className="bg-white rounded-2xl shadow-xl p-6 animate-fadeIn space-y-4">
                    <button
                      onClick={handleGenerate}
                      disabled={loading || !apiHealth?.api_key_configured}
                      className={`w-full py-4 px-6 rounded-xl font-semibold text-white text-lg
                        transition-all duration-300 flex items-center justify-center gap-3
                        ${loading || !apiHealth?.api_key_configured
                          ? 'bg-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1'
                        }`}
                    >
                      {loading ? (
                        <>
                          <Loader className="w-6 h-6 animate-spin" />
                          Génération en cours...
                        </>
                      ) : (
                        <>
                          <FileText className="w-6 h-6" />
                          Générer la Documentation
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleGenerateTests}
                      disabled={loading || !apiHealth?.api_key_configured}
                      className={`w-full py-4 px-6 rounded-xl font-semibold text-white text-lg bg-gradient-to-r from-green-500 to-blue-600 transition-all duration-300 flex items-center justify-center gap-3 ${loading || !apiHealth?.api_key_configured ? 'bg-gray-400 cursor-not-allowed' : 'hover:from-green-600 hover:to-blue-700 shadow-lg hover:shadow-xl transform hover:-translate-y-1'}`}
                      style={{ marginTop: '0.5rem' }}
                    >
                      {loading ? (
                        <>
                          <Loader className="w-6 h-6 animate-spin" />
                          Génération des tests...
                        </>
                      ) : (
                        <>
                          <FileCode className="w-6 h-6" />
                          Générer des tests unitaires
                        </>
                      )}
                    </button>

                    {!apiHealth?.api_key_configured && (
                      <p className="text-center text-yellow-600 mt-3 text-sm">
                        Configurez d'abord la clé API Gemini dans le backend
                      </p>
                    )}
                  </div>
                )}

                {/* Error Display */}
                {error && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <XCircle className="w-6 h-6 text-red-500" />
                      <div>
                        <p className="font-semibold text-red-800">Erreur</p>
                        <p className="text-red-700 text-sm">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Success Info */}
                {documentation && (
                  <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-lg animate-fadeIn">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-500" />
                      <div className="flex-1">
                        <p className="font-semibold text-green-800">Documentation générée !</p>
                        <p className="text-green-700 text-sm">
                          Langage détecté: {documentation.language}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDownload('markdown')}
                          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2"
                          title="Télécharger en Markdown"
                        >
                          <Download className="w-4 h-4" />
                          .md
                        </button>
                        <button
                          onClick={() => handleDownload('html')}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
                          title="Télécharger en HTML"
                        >
                          <Download className="w-4 h-4" />
                          .html
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tests unitaires générés */}
                {unitTests && (
                  <div className="bg-gray-50 border-l-4 border-blue-500 p-4 rounded-lg mt-4 animate-fadeIn">
                    <h3 className="font-semibold text-blue-800 mb-2">Tests unitaires générés :</h3>
                    <pre className="bg-gray-100 p-3 rounded whitespace-pre-wrap">{unitTests}</pre>
                    <button
                      onClick={handleDownloadTests}
                      className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                      Télécharger les tests
                    </button>
                  </div>
                )}
              </div>

              {/* Right Panel - Preview */}
              <div>
                <DocumentPreview documentation={documentation} loading={loading} />
              </div>
            </div>

            {/* Historique des générations */}
            <div className="bg-white rounded-2xl shadow-xl p-6 mt-8 animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Historique des générations</h2>
              {history.length === 0 ? (
                <p className="text-gray-500">Aucune génération enregistrée pour le moment.</p>
              ) : (
                <ul>
                  {history.map((entry, idx) => (
                    <li key={idx} className="mb-2 flex justify-between items-center">
                      <span>{entry.filename} <span className="text-xs text-gray-500">({new Date(entry.timestamp).toLocaleString()})</span></span>
                      <a
                        href={entry.doc_path.replace('generated_docs', '/api/download/markdown')}
                        className="text-blue-600 hover:underline"
                        download
                      >
                        Télécharger
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            <footer className="mt-12 text-center text-white">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
                <p className="text-lg font-semibold mb-2">
                  💡 Propulsé par Google Gemini AI
                </p>
                <p className="text-sm opacity-90">
                  Générez une documentation professionnelle en quelques secondes
                </p>
              </div>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}

export default App;