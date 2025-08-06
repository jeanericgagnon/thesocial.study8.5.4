export const initializeAnalytics = () => {
  if (typeof window !== 'undefined') {
    // Initialize dataLayer array
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(...args: any[]) {
      window.dataLayer.push(arguments);
    };

    // Create and load the script
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-D8KH28HZJT';
    document.head.appendChild(script);

    window.gtag('js', new Date());
    window.gtag('config', 'G-D8KH28HZJT', {
      page_path: window.location.pathname,
      cookie_domain: 'auto',
      send_page_view: true
    });
  }

  // Track route changes
  if (typeof window !== 'undefined') {
    const handleRouteChange = (url: string) => {
      window.gtag('config', 'G-D8KH28HZJT', {
        page_path: url,
      });
    };

    window.addEventListener('popstate', () => {
      handleRouteChange(window.location.pathname);
    });
  }
};