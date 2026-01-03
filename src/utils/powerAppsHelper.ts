/**
 * PowerApps Helper Utilities
 * Provides methods to interact with Microsoft PowerApps
 */

export interface PowerAppsMessage {
  type: string;
  payload?: any;
  timestamp?: number;
}

/**
 * Send data to PowerApps parent application
 */
export const sendToPowerApps = (type: string, payload?: any): void => {
  const message: PowerAppsMessage = {
    type,
    payload,
    timestamp: Date.now(),
  };

  if (window.parent && window.self !== window.top) {
    window.parent.postMessage(message, '*');
    console.log('[PowerApps] Message sent:', message);
  } else {
    console.warn('[PowerApps] Not embedded - message not sent');
  }
};

/**
 * Register a message handler for PowerApps communication
 */
export const registerPowerAppsListener = (
  callback: (message: PowerAppsMessage) => void
): (() => void) => {
  const handler = (event: MessageEvent) => {
    try {
      if (event.data && typeof event.data === 'object') {
        callback(event.data as PowerAppsMessage);
      }
    } catch (error) {
      console.error('[PowerApps] Error handling message:', error);
    }
  };

  window.addEventListener('message', handler);

  // Return cleanup function
  return () => {
    window.removeEventListener('message', handler);
  };
};

/**
 * Check if app is running inside PowerApps
 */
export const isPowerAppsEmbedded = (): boolean => {
  return window.self !== window.top;
};

/**
 * Get PowerApps configuration from URL parameters
 */
export const getPowerAppsConfig = (): Record<string, string> => {
  const params = new URLSearchParams(window.location.search);
  const config: Record<string, string> = {};

  params.forEach((value, key) => {
    config[key] = value;
  });

  return config;
};

/**
 * Notify PowerApps of app state changes
 */
export const notifyPowerAppsStateChange = (state: any): void => {
  sendToPowerApps('STATE_CHANGE', state);
};

/**
 * Request data from PowerApps
 */
export const requestPowerAppsData = (dataType: string): void => {
  sendToPowerApps('DATA_REQUEST', { dataType });
};

