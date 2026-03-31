import React, { useState } from 'react';
import { Network, KeyRound, Building2 } from 'lucide-react';

function Register({ onComplete }) {
  const [formData, setFormData] = useState({
    supplierName: '',
    supplierCode: '',
    receiverName: '',
    receiverCode: ''
  });
  const [generatedKey, setGeneratedKey] = useState(null);

  const handleGenerate = () => {
    // Basic validation
    if (!formData.supplierName || !formData.receiverName) {
      alert("Please fill out both Company Names at minimum.");
      return;
    }
    
    // Generate an alphanumeric key (e.g., NXP-A7F4)
    const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const newKey = `NXP-${randomSuffix}`;
    setGeneratedKey(newKey);
  };

  const handleNext = () => {
    onComplete({ ...formData, networkKey: generatedKey });
  };

  return (
    <div className="login-container">
      <div className="cyber-grid"></div>
      <div className="orb orb-blue"></div>
      <div className="orb orb-purple"></div>
      <div className="data-stream stream-1"></div>
      <div className="data-stream stream-2"></div>

      <div className="login-card premium-glass register-glass">
        <div className="logo-icon-wrapper">
          <Network className="pulse-icon" size={48} />
        </div>
        <h1 className="gradient-title">System Initialization</h1>
        <p className="subtitle">Register endpoints to generate a secure Network Key.</p>
        
        <div className="registration-grid">
          <div className="form-column">
            <h3 className="column-header"><Building2 size={18}/> Supplier Configuration</h3>
            <div className="input-group">
              <label>Company Name</label>
              <input 
                type="text" 
                placeholder="e.g. Apex Retail Corp."
                value={formData.supplierName}
                onChange={e => setFormData({...formData, supplierName: e.target.value})}
              />
            </div>
            <div className="input-group">
              <label>Company Code (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. APX-001"
                value={formData.supplierCode}
                onChange={e => setFormData({...formData, supplierCode: e.target.value})}
              />
            </div>
          </div>

          <div className="form-column">
             <h3 className="column-header"><Building2 size={18}/> Receiver Configuration</h3>
             <div className="input-group">
              <label>Company Name</label>
              <input 
                type="text" 
                placeholder="e.g. Omni Electronics"
                value={formData.receiverName}
                onChange={e => setFormData({...formData, receiverName: e.target.value})}
              />
            </div>
            <div className="input-group">
              <label>Company Code (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. OMN-99B"
                value={formData.receiverCode}
                onChange={e => setFormData({...formData, receiverCode: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div className="generation-section">
          {!generatedKey ? (
            <button className="primary-action generate-btn" onClick={handleGenerate}>
              <KeyRound size={20} /> Generate Network Code
            </button>
          ) : (
             <div className="generated-key-display">
                <span className="key-label">Active Cipher Key:</span>
                <span className="key-value">{generatedKey}</span>
                <p className="key-subtext">Distribute this key securely to your Receiving party.</p>
                <button className="primary-action next-btn" onClick={handleNext}>
                  Sign Into Dashboard Operations
                </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Register;
