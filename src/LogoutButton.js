import React from 'react';

function LogoutButton({ onLogout }) {
  const handleLogout = () => {
    // Call the onLogout function passed as a prop
    if (typeof onLogout === 'function') {
      onLogout();
    }
  };

  return (
    <button onClick={handleLogout} className="logout-button">
      Logout
    </button>
  );
}

export default LogoutButton;
