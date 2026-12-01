import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleDetail() {
  // 1. Lit le segment :id dans l'URL (/articles/2 -> "2")
  const { id } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOne() {
      try {
        // 2. Requete GET ciblee
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        setArticle(null); // 404 ou serveur arrete
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  // Defi 1 : suppression puis redirection vers la liste
  const handleDelete = async () => {
    try {
      await api.delete(`/articles/${id}`);
      navigate('/articles');
    } catch (err) {
      alert("Impossible de supprimer l'article. Verifiez le serveur Express.");
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (!article) return <p>Article introuvable.</p>;

  return (
    <article style={{ background: 'white', padding: '24px', borderRadius: '12px' }}>
      <span className="badge">{article.categorie}</span>
      <h1>{article.titre}</h1>
      <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '6px 0' }}>Auteur : {article.auteur}</p>
      <p>{article.contenu}</p>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '20px' }}>
        <Link to="/articles">&larr; Retour a la liste</Link>
        <button
          onClick={handleDelete}
          style={{ padding: '8px 14px', borderRadius: '8px', border: 'none', background: '#dc2626', color: 'white', fontWeight: '600', cursor: 'pointer' }}
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}