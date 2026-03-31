import React, { useState } from 'react';
import Register from './Register';
import Login from './Login';
import Dashboard from './Dashboard';

function App() {
  const [networkSettings, setNetworkSettings] = useState(null);
  const [role, setRole] = useState(null);

  // Flow State 1: Registration
  if (!networkSettings) {
    return <Register onComplete={setNetworkSettings} />;
  }

  // Flow State 2: Login
  if (!role) {
    return <Login setRole={setRole} />;
  }

  // Flow State 3: Dashboard
  return (
    <Dashboard 
      role={role} 
      networkSettings={networkSettings}
      onLogout={() => {
        setRole(null);
        // Optional: setNetworkSettings(null) to fully reset
      }} 
    />
  );
}

export default App;
