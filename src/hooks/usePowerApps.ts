import { useEffect, useState } from 'react';

/**
 * PowerApps Integration Hook
 * Provides communication between React app and PowerApps
 */

export interface PowerAppsContext {
  isEmbedded: boolean;
  parentOrigin: string | null;
  sendMessage: (message: any) => void;
  lastMessage: any;
}

export const usePowerApps = (): PowerAppsContext => {
  const [isEmbedded, setIsEmbedded] = useState(false);
  const [parentOrigin, setParentOrigin] = useState<string | null>(null);
  const [lastMessage, setLastMessage] = useState<any>(null);

  useEffect(() => {
    // Check if running inside an iframe (PowerApps embedding)
    const embedded = window.self !== window.top;
    setIsEmbedded(embedded);

    // Listen for messages from PowerApps parent
    const handleMessage = (event: MessageEvent) => {
      // Security: Verify origin if needed
      // For now, accepting all origins - customize based on your needs
      console.log('Received message from PowerApps:', event.data);
      setLastMessage(event.data);
      setParentOrigin(event.origin);
    };

    window.addEventListener('message', handleMessage);

    // Notify parent that app is ready
    if (embedded) {
      window.parent.postMessage({ type: 'REACT_APP_READY', timestamp: Date.now() }, '*');
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const sendMessage = (message: any) => {
    if (isEmbedded && window.parent) {
      window.parent.postMessage(message, parentOrigin || '*');
      console.log('Sent message to PowerApps:', message);
    } else {
      console.warn('Not embedded in PowerApps - message not sent:', message);
    }
  };

  return {
    isEmbedded,
    parentOrigin,
    sendMessage,
    lastMessage,
  };
};

