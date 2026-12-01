
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {

    const [titre, setTitre] = useState('');
    const [categorie, setCategorie] = useState('Architecture');
    const [contenu, setContenu] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault(); // Empêche le rechargement HTML du formulaire

        if (!titre.trim() || !contenu.trim()) return;

        // 1. Envoie le nouvel article au serveur Express via POST
        await api.post('/articles', { titre, categorie, contenu });

        // 2. Redirige instantanément vers la liste (qui rechargera les articles via GET)
        navigate('/articles');
    };

    // 3. Rendu JSX du formulaire contrôlé
    return (
        <div className="card">
            <h2>Créer un nouvel article</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Titre :</label>
                    <input
                        type="text"
                        value={titre}
                        onChange={(e) => setTitre(e.target.value)}
                        placeholder="Saisir le titre"
                        required
                    />
                </div>

                <div>
                    <label>Catégorie :</label>
                    <select
                        value={categorie}
                        onChange={(e) => setCategorie(e.target.value)}
                    >
                        <option value="Architecture">Architecture</option>
                        <option value="Technologie">Technologie</option>
                        <option value="Design">Design</option>
                    </select>
                </div>

                <div>
                    <label>Contenu :</label>
                    <textarea
                        value={contenu}
                        onChange={(e) => setContenu(e.target.value)}
                        placeholder="Saisir le contenu de l'article"
                        required
                    />
                </div>

                <button type="submit" className="btn-primary">
                    Créer l'article
                </button>

                <button
                    type="button"
                    onClick={() => navigate('/articles')}
                >
                    Annuler
                </button>
            </form>
        </div>
    );
}
