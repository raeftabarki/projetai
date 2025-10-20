import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

function GeneratedDocsPage() {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    fetchDocs();
  }, []);

  const fetchDocs = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`${API_URL}/api/history`);
      setDocs(res.data.history || []);
    } catch (e) {
      setError('Erreur lors du chargement des documents');
    }
    setLoading(false);
  };

  const handleRead = async (doc) => {
    setSelectedDoc(doc);
    setEditMode(false);
    setEditContent('');
    // Optionally fetch content if not present
    try {
      const res = await axios.get(`${API_URL}/api/download/markdown/${doc.filename}`);
      setEditContent(res.data || '');
    } catch {
      setEditContent('Erreur lors du chargement du contenu');
    }
  };

  const handleDelete = async (doc) => {
    if (!window.confirm('Supprimer ce document ?')) return;
    try {
      await axios.delete(`${API_URL}/api/code/delete/${doc.filename}`);
      fetchDocs();
      setSelectedDoc(null);
    } catch {
      setError('Erreur lors de la suppression');
    }
  };

  const handleEdit = async (doc) => {
    setEditMode(true);
    setEditContent('');
    try {
      const res = await axios.get(`${API_URL}/api/download/markdown/${doc.filename}`);
      setEditContent(res.data || '');
    } catch {
      setEditContent('Erreur lors du chargement du contenu');
    }
  };

  const handleUpdate = async (doc) => {
    // Optionally: implement an endpoint to update doc content
    setEditMode(false);
    // fetchDocs();
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Documents générés</h1>
      {loading && <div>Chargement...</div>}
      {error && <div className="text-red-500">{error}</div>}
      <table className="w-full border mb-8">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Nom du fichier</th>
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {docs.map((doc, idx) => (
            <tr key={idx} className="border-b">
              <td className="p-2 border">{doc.filename}</td>
              <td className="p-2 border">{new Date(doc.timestamp).toLocaleString()}</td>
              <td className="p-2 border space-x-2">
                <button className="text-blue-600" onClick={() => handleRead(doc)}>Lire</button>
                <button className="text-yellow-600" onClick={() => handleEdit(doc)}>Editer</button>
                <button className="text-red-600" onClick={() => handleDelete(doc)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedDoc && !editMode && (
        <div className="bg-gray-50 p-4 rounded shadow mb-4">
          <h2 className="font-bold mb-2">{selectedDoc.filename}</h2>
          <pre className="whitespace-pre-wrap text-sm bg-white p-2 rounded border overflow-x-auto">
            {editContent}
          </pre>
        </div>
      )}
      {selectedDoc && editMode && (
        <div className="bg-yellow-50 p-4 rounded shadow mb-4">
          <h2 className="font-bold mb-2">Editer {selectedDoc.filename}</h2>
          <textarea
            className="w-full border rounded p-2 mb-2"
            rows={12}
            value={editContent}
            onChange={e => setEditContent(e.target.value)}
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded mr-2" onClick={() => handleUpdate(selectedDoc)}>Enregistrer</button>
          <button className="bg-gray-400 text-white px-4 py-2 rounded" onClick={() => setEditMode(false)}>Annuler</button>
        </div>
      )}
    </div>
  );
}

export default GeneratedDocsPage;
