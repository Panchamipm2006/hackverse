import React from 'react';
import { Activity, Globe2, ShieldAlert } from 'lucide-react';

function Login({ setRole }) {
  return (
    <div className="login-container">
      {/* Cool Animated Particles/Grid Background */}
      <div className="cyber-grid"></div>
      <div className="orb orb-blue"></div>
      <div className="orb orb-purple"></div>
      <div className="data-stream stream-1"></div>
      <div className="data-stream stream-2"></div>

      <div className="login-card premium-glass">
        <div className="logo-icon-wrapper">
          <Activity className="pulse-icon" size={48} />
        </div>
        <h1 className="gradient-title">Agentic Supply Chain AI</h1>
        <p className="subtitle">Select Your Operational Role to Initialize</p>
        
        <div className="role-options">
          <button 
            className="role-btn btn-supplier" 
            onClick={() => setRole('supplier')}
          >
            <ShieldAlert size={48} className="role-icon" />
            <div className="role-info">
              <h3>Supplier Command</h3>
              <p>Risk & Route Management</p>
            </div>
          </button>
          
          <button 
            className="role-btn btn-receiver" 
            onClick={() => setRole('receiver')}
          >
            <Globe2 size={48} className="role-icon" />
            <div className="role-info">
              <h3>Receiver Terminal</h3>
              <p>Delivery ETA & Impact Tracking</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
