import { useState, useMemo } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { usePowerApps } from './hooks/usePowerApps'
import { sendToPowerApps, getPowerAppsConfig } from './utils/powerAppsHelper'

function App() {
  const [count, setCount] = useState(0)
  const { isEmbedded, sendMessage, lastMessage } = usePowerApps()
  
  // Get PowerApps configuration from URL parameters
  const powerAppsConfig = useMemo(() => getPowerAppsConfig(), [])

  const handleCountChange = () => {
    const newCount = count + 1
    setCount(newCount)
    
    // Send count update to PowerApps
    if (isEmbedded) {
      sendToPowerApps('COUNT_UPDATED', { count: newCount })
    }
  }

  const sendTestMessage = () => {
    sendMessage({
      type: 'TEST_MESSAGE',
      data: {
        message: 'Hello from React App!',
        timestamp: new Date().toISOString(),
      },
    })
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React + PowerApps</h1>
      
      {/* PowerApps Status */}
      <div className="card" style={{ marginBottom: '20px', background: isEmbedded ? '#1a472a' : '#333' }}>
        <h3>PowerApps Integration Status</h3>
        <p>
          <strong>Embedded in PowerApps:</strong> {isEmbedded ? '✅ Yes' : '❌ No'}
        </p>
        {Object.keys(powerAppsConfig).length > 0 && (
          <div style={{ marginTop: '10px', padding: '10px', background: '#222', borderRadius: '5px' }}>
            <strong>URL Parameters:</strong>
            <pre style={{ fontSize: '12px', textAlign: 'left' }}>
              {JSON.stringify(powerAppsConfig, null, 2)}
            </pre>
          </div>
        )}
        {isEmbedded && (
          <button onClick={sendTestMessage} style={{ marginTop: '10px' }}>
            Send Test Message to PowerApps
          </button>
        )}
        {lastMessage && (
          <div style={{ marginTop: '10px', padding: '10px', background: '#222', borderRadius: '5px' }}>
            <strong>Last Message from PowerApps:</strong>
            <pre style={{ fontSize: '12px', textAlign: 'left' }}>
              {JSON.stringify(lastMessage, null, 2)}
            </pre>
          </div>
        )}
      </div>

      <div className="card">
        <button onClick={handleCountChange}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
