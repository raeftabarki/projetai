import React, { useState } from 'react';
import { Eye, Code, FileText, Loader } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

function DocumentPreview({ documentation, loading }) {
  const [viewMode, setViewMode] = useState('markdown'); // 'markdown' or 'html'

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-12 h-full flex flex-col items-center justify-center animate-fadeIn">
        <Loader className="w-16 h-16 text-blue-500 animate-spin mb-4" />
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Génération en cours...
        </h3>
        <p className="text-gray-500 text-center">
          L'IA analyse votre code et génère la documentation
        </p>
        <div className="mt-6 flex gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    );
  }

  if (!documentation) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-12 h-full flex flex-col items-center justify-center text-center">
        <div className="bg-gray-100 p-8 rounded-full mb-6">
          <FileText className="w-16 h-16 text-gray-400" />
        </div>
        <h3 className="text-2xl font-semibold text-gray-700 mb-3">
          Aperçu de la Documentation
        </h3>
        <p className="text-gray-500 max-w-md">
          Sélectionnez un fichier et cliquez sur "Générer" pour voir la documentation apparaître ici
        </p>
        <div className="mt-8 grid grid-cols-3 gap-4 text-left">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl mb-2">📋</div>
            <div className="text-sm font-semibold text-gray-700">Vue d'ensemble</div>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl mb-2">🔧</div>
            <div className="text-sm font-semibold text-gray-700">Fonctions</div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="text-2xl mb-2">💡</div>
            <div className="text-sm font-semibold text-gray-700">Exemples</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fadeIn">
      {/* Header with tabs */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Eye className="w-6 h-6" />
            2. Prévisualisation
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('markdown')}
              className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                viewMode === 'markdown'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Code className="w-4 h-4" />
              Markdown
            </button>
            <button
              onClick={() => setViewMode('html')}
              className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                viewMode === 'html'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <FileText className="w-4 h-4" />
              HTML
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 max-h-[800px] overflow-y-auto">
        {viewMode === 'markdown' ? (
          <div className="prose prose-slate max-w-none">
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={vscDarkPlus}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
                h1: ({ children }) => (
                  <h1 className="text-3xl font-bold text-gray-900 border-b-2 border-blue-500 pb-2 mb-4">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-2xl font-semibold text-gray-800 mt-6 mb-3 border-l-4 border-blue-500 pl-4">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-semibold text-gray-700 mt-4 mb-2">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside mb-4 space-y-2 text-gray-700">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside mb-4 space-y-2 text-gray-700">
                    {children}
                  </ol>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-4">
                    {children}
                  </blockquote>
                ),
                table: ({ children }) => (
                  <div className="overflow-x-auto mb-4">
                    <table className="min-w-full border-collapse">
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="bg-blue-500 text-white px-4 py-2 text-left font-semibold border border-blue-600">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border border-gray-300 px-4 py-2">
                    {children}
                  </td>
                ),
              }}
            >
              {documentation.markdown}
            </ReactMarkdown>
          </div>
        ) : (
          <iframe
            srcDoc={documentation.html}
            className="w-full h-full min-h-[700px] border-0"
            title="HTML Preview"
            sandbox="allow-same-origin"
          />
        )}
      </div>
    </div>
  );
}

export default DocumentPreview;
