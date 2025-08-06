interface Window {
  dataLayer: any[];
  gtag: (...args: any[]) => void;
  hbspt: {
    forms: {
      create: (config: {
        region: string;
        portalId: string;
        formId: string;
        target: string;
      }) => void;
    };
  };
  jQuery: any;
  fnames: any[];
  ftypes: any[];
}