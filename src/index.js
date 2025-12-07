// ==========================================
// POINT D'ENTRÉE DE L'APPLICATION
// Description: Fichier principal qui démarre l'application React
// C'est ici que le DOM racine est rendu avec le composant App
// ==========================================

// Import des dépendances principales
import React from 'react';
import ReactDOM from 'react-dom/client';

// Import des styles globaux de l'application
import './index.css';

// Import du composant principal App
import App from './App';

// Import de l'utilitaire pour mesurer les performances
import reportWebVitals from './reportWebVitals';

// ==========================================
// CRÉATION DE LA RACINE REACT
// ==========================================

// Crée une racine React et la lie au élément HTML avec l'ID "root"
// C'est ici que toute l'application React sera montée
const root = ReactDOM.createRoot(document.getElementById('root'));

// ==========================================
// RENDU DE L'APPLICATION
// ==========================================

// Rendu du composant App dans la racine
root.render(
  // React.StrictMode aide à identifier les problèmes dans l'application
  // Il active des vérifications supplémentaires et des avertissements
  <React.StrictMode>
    {/* Composant principal de l'application */}
    <App />
  </React.StrictMode>
);

// ==========================================
// MESURE DES PERFORMANCES
// ==========================================

// Fonction optionnelle pour mesurer les performances de l'application
// Vous pouvez passer console.log pour afficher les métriques dans la console
// ou envoyer les données à un service d'analytics
// Plus d'infos: https://bit.ly/CRA-vitals
reportWebVitals();
