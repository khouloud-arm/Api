// ==========================================
// COMPOSANT: UserList
// Description: Composant React pour afficher une liste d'utilisateurs
// récupérés depuis l'API JSONPlaceholder avec gestion d'état
// ==========================================

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserList.css';

function UserList() {
  // ==========================================
  // HOOKS D'ÉTAT (useState)
  // ==========================================
  
  // État pour stocker la liste des utilisateurs récupérés de l'API
  const [listOfUser, setListOfUser] = useState([]);
  
  // État pour gérer le statut de chargement
  // true = en cours de chargement, false = chargement terminé
  const [loading, setLoading] = useState(true);
  
  // État pour stocker les messages d'erreur éventuels
  const [error, setError] = useState(null);

  // ==========================================
  // HOOK D'EFFET (useEffect)
  // ==========================================
  
  // useEffect s'exécute une seule fois au montage du composant
  // Le tableau vide [] signifie qu'il n'y a pas de dépendances
  useEffect(() => {
    // Fonction asynchrone pour récupérer les données
    const fetchUsers = async () => {
      try {
        // Appel API GET vers JSONPlaceholder pour obtenir les utilisateurs
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        // Mise à jour de l'état avec les données reçues
        setListOfUser(response.data);
        // Marquer le chargement comme terminé
        setLoading(false);
      } catch (err) {
        // Capture et affichage du message d'erreur en cas d'échec
        setError('Erreur lors du chargement des utilisateurs');
        // Marquer le chargement comme terminé (même en cas d'erreur)
        setLoading(false);
      }
    };

    // Appel de la fonction asynchrone
    fetchUsers();
  }, []);

  // ==========================================
  // FONCTION UTILITAIRE: Générer les couleurs des avatars
  // ==========================================
  
  // Fonction qui attribue une couleur unique à chaque utilisateur basée sur son ID
  const getAvatarColor = (id) => {
    // Tableau de couleurs féministes disponibles
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#fee140', '#30cfd0'];
    // Utilise l'opérateur modulo (%) pour boucler à travers les couleurs
    // Cela assure que chaque utilisateur reçoit une couleur unique
    return colors[id % colors.length];
  };

  // ==========================================
  // RENDU CONDITIONNEL: État de chargement
  // ==========================================
  
  // Affiche un spinner et un message si les données sont en cours de chargement
  if (loading) {
    return (
      <div className="loading">
        {/* Spinner CSS animé */}
        <div className="spinner"></div>
        <p>Chargement des utilisateurs...</p>
      </div>
    );
  }

  // ==========================================
  // RENDU CONDITIONNEL: Gestion des erreurs
  // ==========================================
  
  // Affiche un message d'erreur si une erreur s'est produite
  if (error) {
    return <div className="error">❌ {error}</div>;
  }

  // ==========================================
  // RENDU PRINCIPAL: Affichage de la liste des utilisateurs
  // ==========================================
  
  return (
    <div className="user-list-container">
      {/* En-tête avec titre et compteur */}
      <div className="header-section">
        <h1>👥 Liste des Utilisateurs</h1>
        {/* Affiche le nombre total d'utilisateurs chargés */}
        <p className="user-count">Total: {listOfUser.length} utilisateurs</p>
      </div>
      
      {/* Grille responsive pour afficher les cartes utilisateur */}
      <div className="users-grid">
        {/* Boucle sur chaque utilisateur avec la méthode map() et crée une carte */}
        {listOfUser.map((user) => (
          // Clé unique (key) pour identifier chaque élément de la liste - React les recommande
          <div key={user.id} className="user-card">
            
            {/* ========== SECTION AVATAR ========== */}
            <div className="avatar-section">
              {/* Avatar circulaire avec la première lettre du nom */}
              <div className="avatar" style={{ background: getAvatarColor(user.id) }}>
                {/* Affiche la première lettre du nom en majuscule */}
                {user.name.charAt(0).toUpperCase()}
              </div>
              {/* Numéro d'ID de l'utilisateur */}
              <span className="user-id">#{user.id}</span>
            </div>
            
            {/* ========== SECTION HEADER ========== */}
            <div className="user-header">
              {/* Nom complet de l'utilisateur */}
              <h2>{user.name}</h2>
              {/* Nom d'utilisateur avec @ symbole */}
              <p className="username">@{user.username}</p>
            </div>
            
            {/* ========== SECTION CONTENU - INFORMATIONS DE L'UTILISATEUR ========== */}
            <div className="user-content">
              
              {/* EMAIL */}
              <div className="info-item">
                <span className="icon">✉️</span>
                <div>
                  <p><strong>Email:</strong></p>
                  {/* Lien mailto pour envoyer un email directement */}
                  <a href={`mailto:${user.email}`}>{user.email}</a>
                </div>
              </div>
              
              {/* TÉLÉPHONE */}
              <div className="info-item">
                <span className="icon">📱</span>
                <div>
                  <p><strong>Téléphone:</strong></p>
                  <p>{user.phone}</p>
                </div>
              </div>
              
              {/* SITE WEB */}
              <div className="info-item">
                <span className="icon">🌐</span>
                <div>
                  <p><strong>Site Web:</strong></p>
                  {/* Lien hypertexte qui s'ouvre dans un nouvel onglet */}
                  <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a>
                </div>
              </div>
              
              {/* ENTREPRISE */}
              <div className="info-item">
                <span className="icon">🏢</span>
                <div>
                  <p><strong>Entreprise:</strong></p>
                  {/* Accès à l'objet imbriqué company.name */}
                  <p>{user.company.name}</p>
                </div>
              </div>
              
              {/* ADRESSE */}
              <div className="info-item">
                <span className="icon">📍</span>
                <div>
                  <p><strong>Adresse:</strong></p>
                  {/* Affiche la rue et la ville de l'adresse */}
                  <p>{user.address.street}, {user.address.city}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// EXPORT DU COMPOSANT
// ==========================================

// Exporte le composant UserList par défaut pour l'utiliser dans App.js
export default UserList;
