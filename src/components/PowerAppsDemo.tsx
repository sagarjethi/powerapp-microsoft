import { useState } from 'react';
import { usePowerApps } from '../hooks/usePowerApps';
import { sendToPowerApps } from '../utils/powerAppsHelper';

/**
 * PowerApps Demo Component
 * Demonstrates various PowerApps integration features
 */
export const PowerAppsDemo = () => {
  const { isEmbedded, sendMessage, lastMessage, parentOrigin } = usePowerApps();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Send form data to PowerApps
    sendToPowerApps('FORM_SUBMITTED', formData);
    
    // Clear form
    setFormData({ name: '', email: '', message: '' });
    
    alert('Data sent to PowerApps!');
  };

  const requestUserData = () => {
    sendMessage({
      type: 'REQUEST_USER_DATA',
      timestamp: Date.now(),
    });
  };

  const notifyAction = (action: string) => {
    sendToPowerApps('USER_ACTION', { action, timestamp: new Date().toISOString() });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>PowerApps Integration Demo</h2>
      
      {/* Connection Status */}
      <div style={{ 
        padding: '15px', 
        marginBottom: '20px', 
        background: isEmbedded ? '#1a472a' : '#472a1a',
        borderRadius: '8px',
        border: `2px solid ${isEmbedded ? '#4ade80' : '#fb923c'}`
      }}>
        <h3>Connection Status</h3>
        <p><strong>Embedded:</strong> {isEmbedded ? '✅ Connected' : '❌ Not Connected'}</p>
        {parentOrigin && <p><strong>Parent Origin:</strong> {parentOrigin}</p>}
      </div>

      {/* Action Buttons */}
      <div style={{ marginBottom: '20px' }}>
        <h3>Test Actions</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={requestUserData}>
            Request User Data
          </button>
          <button onClick={() => notifyAction('BUTTON_CLICKED')}>
            Notify Click
          </button>
          <button onClick={() => sendToPowerApps('REFRESH', {})}>
            Request Refresh
          </button>
        </div>
      </div>

      {/* Form Example */}
      <div style={{ marginBottom: '20px' }}>
        <h3>Sample Form (Send to PowerApps)</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
          />
          <textarea
            placeholder="Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows={4}
            style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
          />
          <button type="submit" style={{ padding: '12px', cursor: 'pointer' }}>
            Submit to PowerApps
          </button>
        </form>
      </div>

      {/* Last Message */}
      {lastMessage && (
        <div style={{ 
          padding: '15px', 
          background: '#1e293b', 
          borderRadius: '8px',
          marginTop: '20px'
        }}>
          <h3>Last Message Received</h3>
          <pre style={{ 
            overflow: 'auto', 
            padding: '10px', 
            background: '#0f172a',
            borderRadius: '5px',
            fontSize: '12px'
          }}>
            {JSON.stringify(lastMessage, null, 2)}
          </pre>
        </div>
      )}

      {/* Instructions */}
      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        background: '#1e293b',
        borderRadius: '8px',
        fontSize: '14px'
      }}>
        <h4>💡 How to Test</h4>
        <ol style={{ textAlign: 'left', lineHeight: '1.8' }}>
          <li>Embed this app in a PowerApps IFrame component</li>
          <li>Set IFrame URL to: <code>http://localhost:3000</code></li>
          <li>Click buttons above to send messages</li>
          <li>Check PowerApps console for received messages</li>
          <li>Send messages from PowerApps to see them appear below</li>
        </ol>
      </div>
    </div>
  );
};

