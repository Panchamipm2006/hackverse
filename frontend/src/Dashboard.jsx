import React, { useState } from 'react';
import { 
  ScanSearch, LineChart, Cpu, Truck, BellRing, Send, Loader2, LogOut,
  AlertTriangle, PackageOpen, LayoutDashboard, ChevronRight, Hash, Globe, Navigation, Network
} from 'lucide-react';

function Dashboard({ role, networkSettings, onLogout }) {
  const { networkKey, supplierName, receiverName } = networkSettings || {};
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeStep, setActiveStep] = useState(0); 
  const [pipelineData, setPipelineData] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('simulation');

  const [enteredKey, setEnteredKey] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState('');

  const handleConnect = () => {
    if (enteredKey.trim().toUpperCase() === networkKey?.toUpperCase()) {
      setIsConnected(true);
      setConnectionError('');
    } else {
      setConnectionError('Invalid Network ID. Connection failed.');
    }
  };

  const isSupplier = role === 'supplier';

  // Dynamic Navigation based on role
  const NAV_ITEMS = isSupplier ? [
    { id: 'simulation', label: 'Simulation Engine', icon: LayoutDashboard },
    { id: 'risk', label: 'Risk Command Center', icon: AlertTriangle },
    { id: 'decision', label: 'Autonomous Logic', icon: Cpu },
    { id: 'logistics', label: 'Logistics Control', icon: Truck },
    { id: 'outcome', label: 'System Telemetry', icon: BellRing }
  ] : [
    { id: 'simulation', label: 'Global Inquiry', icon: LayoutDashboard },
    { id: 'tracking', label: 'Active Tracking', icon: PackageOpen },
    { id: 'delays', label: 'Delay Index', icon: LineChart },
    { id: 'outcome', label: 'Final Verification', icon: BellRing }
  ];

  const SUPPLIER_AGENTS = [
    { id: 1, title: 'Risk Monitoring', icon: ScanSearch },
    { id: 2, title: 'Risk Prediction', icon: LineChart },
    { id: 3, title: 'Decision Making', icon: Cpu },
    { id: 4, title: 'Logistics Options', icon: Truck },
    { id: 5, title: 'Route Alert', icon: BellRing }
  ];

  const RECEIVER_AGENTS = [
    { id: 1, title: 'Order Tracking', icon: ScanSearch },
    { id: 2, title: 'Delay Monitoring', icon: LineChart },
    { id: 3, title: 'ETA Evaluator', icon: Cpu },
    { id: 4, title: 'Transit Logistics', icon: Truck },
    { id: 5, title: 'Status Notification', icon: BellRing }
  ];

  const AGENTS = isSupplier ? SUPPLIER_AGENTS : RECEIVER_AGENTS;

  const handleProcess = async () => {
    if (!inputText.trim()) return;
    setIsProcessing(true);
    setError(null);
    setPipelineData(null);
    setActiveStep(1);
    setActiveTab('simulation'); // force back to simulation on run

    if (isSupplier) {
      try {
        const response = await fetch('http://localhost:8000/api/process', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ event: inputText })
        });

        if (!response.ok) throw new Error('Failed to process event');
        const data = await response.json();
        setPipelineData(data);
        
        // Save it to simulate the pipeline context for the receiver
        localStorage.setItem(`network_${networkKey}`, JSON.stringify(data));
        
        startPipelineAnimation();
      } catch (err) {
        setError(err.message);
        setIsProcessing(false);
        setActiveStep(0);
      }
    } else {
      // Receiver Flow
      const query = inputText.trim().toUpperCase();
      if (query === networkKey) {
        setTimeout(() => {
          const savedData = localStorage.getItem(`network_${networkKey}`);
          if (savedData) {
            setPipelineData(JSON.parse(savedData));
            startPipelineAnimation();
          } else {
            setError("No active disruptions found. The Supplier has not initiated any incidents for this network.");
            setIsProcessing(false);
            setActiveStep(0);
          }
        }, 1000); // Simulate network latency
      } else {
        setError(`Invalid Network Key. Please verify and enter a valid key (e.g. ${networkKey})`);
        setIsProcessing(false);
        setActiveStep(0);
      }
    }
  };

  const startPipelineAnimation = () => {
    let step = 1;
    const interval = setInterval(() => {
      step += 1;
      setActiveStep(step);
      if (step >= 6) {
        clearInterval(interval);
        setIsProcessing(false);
      }
    }, 700);
  };

  const PipelineVisualizer = () => (
    <div className="pipeline-container">
      {AGENTS.map((agent) => {
        const Icon = agent.icon;
        const isActive = activeStep === agent.id;
        const isCompleted = activeStep > agent.id;
        let className = 'agent-node';
        if (isActive) className += ' active';
        if (isCompleted) className += ' completed';

        return (
          <div key={agent.id} className={className}>
            <div className="agent-icon">
              {isActive ? <Loader2 size={20} className="spinner" /> : <Icon size={20} />}
            </div>
            <div className="agent-title">{agent.title}</div>
            {agent.id === 1 && pipelineData && activeStep > 1 && (
              <div className={`badge ${pipelineData.risk_level}`}>
                {pipelineData.risk_level} Risk
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  // -------------------------
  // PAGE RENDERERS
  // -------------------------
  const renderSimulationTab = () => {
    if (isSupplier) {
      return (
        <div className="tab-page animation-fade-in">
          <div className="page-header">
            <h2><LayoutDashboard size={28} className="icon-align" /> Event Simulation Engine</h2>
            <p>Trigger complex global supply chain disruptions to test autonomous resolution capabilities.</p>
          </div>
          
          <div className="input-section glass-panel">
            <label className="input-label">Initiate Incident</label>
            <div className="chat-input">
              <input 
                type="text" 
                placeholder="e.g. Severe flooding has washed out the primary route in Shenzhen..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isProcessing}
                onKeyDown={(e) => e.key === 'Enter' && handleProcess()}
              />
              <button onClick={handleProcess} disabled={isProcessing || !inputText.trim()} className="primary-action">
                {isProcessing ? <Loader2 className="spinner" /> : <Send size={20} />}
                {isProcessing ? 'Processing Grid...' : 'Execute Simulator'}
              </button>
            </div>
            {error && <div className="error-text">API Error: {error}</div>}
          </div>

          <h3 className="section-subtitle">Real-Time Processing Pipeline</h3>
          <PipelineVisualizer />
        </div>
      );
    } else {
      return (
        <div className="tab-page animation-fade-in">
          <div className="page-header purple-themed">
            <h2><ScanSearch size={28} className="icon-align" /> Freight Tracking Portal</h2>
            <p>Query your active shipments to identify potential routing delays or ETA impacts.</p>
          </div>
          
          <div className="input-section glass-panel">
            <label className="input-label">Network Verification</label>
            <div className="chat-input">
              <input 
                type="text" 
                placeholder={`Enter Network Key (e.g. ${networkKey}) to pull supplier telemetry...`}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isProcessing}
                onKeyDown={(e) => e.key === 'Enter' && handleProcess()}
              />
              <button onClick={handleProcess} disabled={isProcessing || !inputText.trim()} className="primary-action">
                {isProcessing ? <Loader2 className="spinner" /> : <ScanSearch size={20} />}
                {isProcessing ? 'Locating...' : 'Sync Network Data'}
              </button>
            </div>
            {error && <div className="error-text">System Alert: {error}</div>}
          </div>

          <h3 className="section-subtitle">Network Validation Sequence</h3>
          <PipelineVisualizer />
        </div>
      );
    }
  };

  // Supplier Pages
  const renderRiskTab = () => (
    <div className="tab-page animation-fade-in">
      <div className="page-header alert-themed">
        <h2><AlertTriangle size={28} /> Risk Command Center</h2>
        <p>Telemetry reading from global nodal sensors</p>
      </div>
      <div className="data-table-container glass-panel">
        <table className="real-table">
          <tbody>
            <tr><td>Metric ID</td><td>#RX-8092-A</td></tr>
            <tr><td>Region Zone</td><td>Global Axis</td></tr>
            <tr><td>Threat Index</td><td>{(pipelineData && activeStep >= 2) ? pipelineData.risk_score : 'Awaiting data...'}</td></tr>
            <tr><td>Classification</td>
              <td>{(pipelineData && activeStep >= 2) ? (
                <span className={`badge ${pipelineData.risk_level}`}>{pipelineData.risk_level}</span>
              ) : '--'}</td>
            </tr>
            <tr><td>Base Incident</td><td className="hl-red">{(pipelineData && activeStep >= 2) ? pipelineData.reason : 'No anomalies detected.'}</td></tr>
            <tr><td>Cascading Prediction</td><td>{(pipelineData && activeStep >= 3) ? pipelineData.prediction : 'Pending simulation computation...'}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderDecisionTab = () => (
    <div className="tab-page animation-fade-in">
      <div className="page-header cpu-themed">
        <h2><Cpu size={28} /> Autonomous Logic Core</h2>
        <p>Algorithmic pivot decisions enacted asynchronously</p>
      </div>
      <div className="action-card glass-panel">
        <h3>System Output</h3>
        <div className="large-metric hl-blue">
          {(pipelineData && activeStep >= 4) ? pipelineData.decision : 'Awaiting processing pipeline...'}
        </div>
        <div className="meta-info">
          <span><Hash size={14}/> Node Autonomy: Engaged</span>
          <span><Globe size={14}/> Clearance: Zero-Touch</span>
        </div>
      </div>
    </div>
  );

  const renderLogisticsTab = () => (
    <div className="tab-page animation-fade-in">
      <div className="page-header truck-themed">
        <h2><Truck size={28} /> Logistics Control</h2>
        <p>Physical routing modifications mapping to grid</p>
      </div>
      <div className="data-table-container glass-panel">
         <table className="real-table">
          <tbody>
            <tr><td>Route Directive</td><td className="hl-green">{(pipelineData && activeStep >= 5) ? pipelineData.action_taken : 'Standing by...'}</td></tr>
            <tr><td>Manifest Status</td><td>Updating Ledgers</td></tr>
            <tr><td>Port Authority</td><td>Authorized</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  // Receiver Pages
  const renderTrackingTab = () => (
    <div className="tab-page animation-fade-in">
      <div className="page-header purple-themed">
        <h2><PackageOpen size={28} /> Active Tracking</h2>
        <p>Live status of your inbound global freight</p>
      </div>
      <div className="action-card glass-panel">
        <h3>Delivery Status</h3>
        <div className="large-metric glow-text-blue">
          {(pipelineData && activeStep >= 4) ? pipelineData.action_taken : 'Monitoring scheduled routes...'}
        </div>
        <div className="meta-info">
          <span><Navigation size={14}/> BOL: A99-2311-B</span>
          <span><Globe size={14}/> Transport: Multi-Modal</span>
        </div>
      </div>
    </div>
  );

  const renderDelayTab = () => (
    <div className="tab-page animation-fade-in">
      <div className="page-header yellow-themed">
        <h2><LineChart size={28} /> Delay Index</h2>
        <p>Predictive ETA modifications and transit alerts</p>
      </div>
      <div className="data-table-container glass-panel">
         <table className="real-table">
          <tbody>
            <tr><td>Alert Description</td><td className="hl-yellow">{(pipelineData && activeStep >= 2) ? pipelineData.prediction : 'All operations running nominally.'}</td></tr>
            <tr><td>Impact Gravity</td><td>{(pipelineData && activeStep >= 2) ? <span className={`badge ${pipelineData.risk_level}`}>{pipelineData.risk_level}</span> : 'Zero'}</td></tr>
            <tr><td>Route Adjustments</td><td>{(pipelineData && activeStep >= 3) ? 'Recalibrated automatically' : 'N/A'}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  // Shared Outcome Tab
  const renderOutcomesTab = () => (
    <div className="tab-page animation-fade-in">
      <div className="page-header green-themed">
        <h2><BellRing size={28} /> System Telemetry (Final Log)</h2>
        <p>End-to-end outcome resolution</p>
      </div>
      <div className="outcome-resolution glass-panel">
        <h3>Final Agentic Verification</h3>
        <div className="verification-status hl-green">
           {(pipelineData && activeStep >= 5) ? pipelineData.system_status : 'Pending...'}
        </div>
        <div className="final-explanation-block">
          <strong>Official Log Entry:</strong><br/>
          {(pipelineData && activeStep >= 6) ? pipelineData.final_explanation : 'Awaiting event triggers to generate official resolution logs.'}
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'simulation': return renderSimulationTab();
      case 'risk': return renderRiskTab();
      case 'decision': return renderDecisionTab();
      case 'logistics': return renderLogisticsTab();
      case 'tracking': return renderTrackingTab();
      case 'delays': return renderDelayTab();
      case 'outcome': return renderOutcomesTab();
      default: return renderSimulationTab();
    }
  };

  return (
    <div className={`app-layout ${role}`}>
      {/* Sidebar Navigation */}
      <nav className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">{isSupplier ? '🏭' : '📦'}</div>
          <div>
            <h1 className="brand-title">Agentic OS</h1>
            <p className="brand-role">{isSupplier ? 'Supplier Access' : 'Receiver Access'}</p>
          </div>
        </div>
        
        {/* Network Connection Code Widget */}
        <div className="network-connection">
          <div className="connection-header">
            <Hash size={14} /> <span>Network Key</span>
          </div>
          {!isConnected ? (
             <div className="code-text obfuscated" style={{ fontSize: '0.9rem', color: '#9ca3af' }}>[ ENTER KEY TO CONNECT ]</div>
          ) : (
             <div className="code-text">{networkKey}</div>
          )}
          <div className="connection-partner">
            <span>{isSupplier ? 'Supplying To:' : 'Receiving From:'}</span>
            <strong>{!isConnected ? '[ PENDING CONNECTION ]' : (isSupplier ? receiverName : supplierName)}</strong>
          </div>
        </div>

        {isConnected && (
          <ul className="nav-list">
            {NAV_ITEMS.map(item => (
              <li key={item.id}>
                <button 
                  className={`nav-button ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                  {activeTab === item.id && <ChevronRight size={16} className="nav-arrow" />}
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={onLogout}>
            <LogOut size={16} /> Secure Exit
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="main-content">
        <div className="live-bg main-bg"></div>
        <div className="content-container" style={{ display: 'flex', flexDirection: 'column' }}>
          {!isConnected ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', flex: 1 }}>
              <div className="glass-panel" style={{ maxWidth: '400px', width: '100%', padding: '2.5rem', textAlign: 'center' }}>
                <Network size={48} className="pulse-icon" style={{ margin: '0 auto 1.5rem auto', color: 'var(--accent)', display: 'block' }} />
                <h2 style={{ marginBottom: '1rem', color: 'var(--text-h)', fontSize: '1.5rem' }}>Network Initialization</h2>
                <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Please enter your secure Network ID to establish a connection.
                </p>
                
                <div className="input-group" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Network Key</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                      type="text" 
                      placeholder="e.g. NXP-A7F4" 
                      value={enteredKey} 
                      onChange={e => setEnteredKey(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleConnect()}
                      style={{ 
                        flex: 1, 
                        padding: '0.75rem', 
                        borderRadius: '6px', 
                        border: '1px solid rgba(255, 255, 255, 0.1)', 
                        background: 'rgba(0, 0, 0, 0.2)', 
                        color: 'inherit',
                        outline: 'none',
                        fontFamily: 'inherit'
                      }}
                    />
                  </div>
                </div>
                <button 
                  onClick={handleConnect} 
                  className="primary-action" 
                  style={{ width: '100%', padding: '0.875rem', justifyContent: 'center', borderRadius: '6px' }}
                >
                  Establish Connection <ChevronRight size={16} />
                </button>
                {connectionError && <div className="error-text" style={{ marginTop: '1rem', color: '#ef4444', fontSize: '0.85rem' }}>{connectionError}</div>}
              </div>
            </div>
          ) : (
            renderContent()
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
