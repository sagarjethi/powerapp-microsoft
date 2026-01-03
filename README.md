# React + Vite + PowerApps Integration

A modern React application with TypeScript and Vite, fully integrated with Microsoft PowerApps.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📋 Features

- ⚡️ **Vite** - Lightning fast development
- ⚛️ **React 19** - Latest React with TypeScript
- 🔌 **PowerApps Integration** - Full bi-directional communication
- 🌐 **CORS Enabled** - Ready for embedding
- 🎨 **Modern UI** - Clean and responsive design
- 🔧 **TypeScript** - Type-safe development

## 🔗 PowerApps Integration

This app includes comprehensive PowerApps integration:

### Custom Hooks
- **`usePowerApps()`** - React hook for PowerApps communication
  - `isEmbedded` - Check if running in PowerApps
  - `sendMessage()` - Send messages to PowerApps
  - `lastMessage` - Receive messages from PowerApps
  - `parentOrigin` - Get parent window origin

### Helper Utilities
- `sendToPowerApps()` - Send typed messages
- `isPowerAppsEmbedded()` - Check embedding status
- `getPowerAppsConfig()` - Get URL parameters
- `notifyPowerAppsStateChange()` - Notify state changes
- `requestPowerAppsData()` - Request data from PowerApps

## 📁 Project Structure

```
powerapp-microsoft/
├── src/
│   ├── components/
│   │   └── PowerAppsDemo.tsx    # Demo component
│   ├── hooks/
│   │   └── usePowerApps.ts      # PowerApps hook
│   ├── utils/
│   │   └── powerAppsHelper.ts   # Helper utilities
│   ├── App.tsx                  # Main app with integration
│   └── main.tsx
├── vite.config.ts               # Vite config (port 3000, CORS)
├── package.json
└── POWERAPPS_INTEGRATION.md     # Detailed integration guide
```

## 🔧 Configuration

### Vite Config (Port 3000)

The app is configured to always run on port 3000 with CORS enabled:

```typescript
server: {
  port: 3000,
  strictPort: true,
  host: true,
  cors: true,
}
```

### PowerApps Scripts

```bash
npm run powerapps:init    # Initialize PowerApps config
npm run powerapps:deploy  # Build for deployment  
npm run powerapps:test    # Test in preview mode
```

## 📖 Usage Example

```typescript
import { usePowerApps } from './hooks/usePowerApps';
import { sendToPowerApps } from './utils/powerAppsHelper';

function MyComponent() {
  const { isEmbedded, sendMessage, lastMessage } = usePowerApps();

  const handleClick = () => {
    // Send message to PowerApps
    sendToPowerApps('BUTTON_CLICKED', { 
      buttonId: 'submit',
      timestamp: Date.now() 
    });
  };

  return (
    <div>
      <p>Embedded: {isEmbedded ? 'Yes' : 'No'}</p>
      <button onClick={handleClick}>Send to PowerApps</button>
      {lastMessage && <pre>{JSON.stringify(lastMessage, null, 2)}</pre>}
    </div>
  );
}
```

## 🌐 Embedding in PowerApps

1. Add an **IFrame** control in PowerApps
2. Set IFrame URL to `http://localhost:3000` (dev) or your production URL
3. The app will auto-detect embedding and enable communication
4. Use `postMessage` API to communicate between PowerApps and React

See `POWERAPPS_INTEGRATION.md` for detailed integration guide.

## 🛠️ Tech Stack

- **React 19.2.0** - UI Framework
- **TypeScript 5.9** - Type Safety
- **Vite 7.2** - Build Tool
- **ESLint** - Code Quality

## 📝 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Lint code
npm run lint

# Build for production
npm run build
```

## 🔒 Security

- CORS configured for PowerApps
- Content Security headers
- Message origin validation (customizable)
- TypeScript for type safety

## 📚 Documentation

- [PowerApps Integration Guide](./POWERAPPS_INTEGRATION.md)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [PowerApps Documentation](https://docs.microsoft.com/en-us/powerapps/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT

---

**Built with ❤️ for PowerApps Integration**
