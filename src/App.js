// ==========================================
// COMPOSANT PRINCIPAL: App
// Description: Composant racine de l'application
// C'est le composant principal qui structure toute l'application
// ==========================================

import './App.css';
import UserList from './UserList';

// Fonction composant App
function App() {
  return (
    // Conteneur principal de l'application avec classe CSS
    <div className="App">
      {/* Appel du composant UserList qui affiche la liste des utilisateurs */}
      <UserList />
    </div>
  );
}

// ==========================================
// EXPORT DU COMPOSANT
// ==========================================

// Exporte le composant App par défaut pour qu'il soit utilisé dans index.js
export default App;
