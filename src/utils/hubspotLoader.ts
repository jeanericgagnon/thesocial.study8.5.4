let scriptPromise: Promise<void> | null = null;

export const loadHubspotScript = () => {
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      // Remove any existing script
      const existingScript = document.querySelector('script[src*="hsforms"]');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }

      const script = document.createElement('script');
      script.src = '//js.hsforms.net/forms/v2.js';
      script.async = true;
      
      script.onload = () => resolve();
      script.onerror = () => {
        scriptPromise = null;
        reject(new Error('Failed to load HubSpot form script'));
      };

      document.body.appendChild(script);
    });
  }
  return scriptPromise;
};