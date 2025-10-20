import React, { useRef } from 'react';
import { Upload, File, X } from 'lucide-react';

const SUPPORTED_EXTENSIONS = [
  '.py', '.js', '.jsx', '.ts', '.tsx', '.java', '.cpp', '.c', 
  '.cs', '.go', '.rb', '.php', '.swift', '.kt', '.rs', '.html', 
  '.css', '.vue', '.dart', '.r', '.m', '.scala'
];

function FileUploader({ onFileSelect, selectedFile }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      validateAndSelectFile(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      validateAndSelectFile(file);
    }
  };

  const validateAndSelectFile = (file) => {
    const extension = '.' + file.name.split('.').pop().toLowerCase();
    if (!SUPPORTED_EXTENSIONS.includes(extension)) {
      alert(`Format non supporté. Extensions acceptées: ${SUPPORTED_EXTENSIONS.join(', ')}`);
      return;
    }
    onFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleRemoveFile = () => {
    onFileSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Upload className="w-6 h-6 text-blue-500" />
        1. Sélectionner un fichier
      </h2>

      {!selectedFile ? (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => fileInputRef.current?.click()}
          className="border-3 border-dashed border-gray-300 rounded-xl p-12 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all duration-300"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="bg-blue-100 p-6 rounded-full">
              <Upload className="w-12 h-12 text-blue-500" />
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-700">
                Glissez-déposez un fichier ici
              </p>
              <p className="text-gray-500 mt-2">ou cliquez pour parcourir</p>
            </div>
            <div className="mt-4 text-sm text-gray-500">
              <p className="font-medium mb-2">Formats supportés :</p>
              <p className="text-xs">
                Python, JavaScript, TypeScript, Java, C++, C#, Go, Ruby, PHP, Swift, Kotlin, Rust...
              </p>
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            accept={SUPPORTED_EXTENSIONS.join(',')}
            className="hidden"
          />
        </div>
      ) : (
        <div className="border-2 border-blue-500 rounded-xl p-6 bg-blue-50 animate-fadeIn">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="bg-blue-500 p-3 rounded-lg">
                <File className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-lg break-all">
                  {selectedFile.name}
                </p>
                <p className="text-gray-600 text-sm mt-1">
                  {formatFileSize(selectedFile.size)}
                </p>
                <p className="text-blue-600 text-xs mt-1">
                  ✓ Fichier prêt à être analysé
                </p>
              </div>
            </div>
            <button
              onClick={handleRemoveFile}
              className="p-2 hover:bg-red-100 rounded-lg transition-colors group"
              title="Supprimer le fichier"
            >
              <X className="w-6 h-6 text-gray-500 group-hover:text-red-500" />
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          💡 <strong>Astuce :</strong> Le générateur analyse automatiquement la structure, 
          les fonctions, classes et crée une documentation complète avec exemples d'utilisation.
        </p>
      </div>
    </div>
  );
}

export default FileUploader;
