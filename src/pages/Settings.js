import React, { useState } from 'react';

function Settings() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    document.body.className = theme === 'light' ? 'dark-theme' : 'light-theme';
  };

  return (
    <div>
      <h1>⚙️ Settings</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode 🌗
      </button>
    </div>
  );
}

export default Settings;
