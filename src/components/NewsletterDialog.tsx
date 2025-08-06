import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

interface NewsletterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NewsletterDialog({ open, onOpenChange }: NewsletterDialogProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<'san-diego' | 'orange-county' | 'be-in-the-know' | null>(null);

  useEffect(() => {
    if (open && selectedLocation) {
      // Load Mailchimp validation script
      const script = document.createElement('script');
      script.src = '//s3.amazonaws.com/downloads.mailchimp.com/js/mc-validate.js';
      script.type = 'text/javascript';
      document.head.appendChild(script);

      // Initialize Mailchimp form validation
      script.onload = () => {
        const validationScript = document.createElement('script');
        validationScript.type = 'text/javascript';
        validationScript.innerHTML = `
          (function($) {
            window.fnames = new Array(); 
            window.ftypes = new Array();
            fnames[1]='FNAME';ftypes[1]='text';
            fnames[2]='LNAME';ftypes[2]='text';
            fnames[0]='EMAIL';ftypes[0]='email';
            fnames[3]='MMERGE3';ftypes[3]='number';
          }(jQuery));
          var $mcj = jQuery.noConflict(true);
        `;
        document.head.appendChild(validationScript);
      };

      // Listen for form submission success
      const handleFormSubmit = (e: Event) => {
        const form = e.target as HTMLFormElement;
        if (form && form.id === 'mc-embedded-subscribe-form') {
          setTimeout(() => {
            setShowSuccess(true);
            confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 }
            });
          }, 1000);
        }
      };

      document.addEventListener('submit', handleFormSubmit);

      return () => {
        document.removeEventListener('submit', handleFormSubmit);
        // Clean up scripts
        const scripts = document.querySelectorAll('script[src*="mc-validate.js"]');
        scripts.forEach(script => script.remove());
      };
    }
  }, [open, selectedLocation]);

  const handleClose = () => {
    setSelectedLocation(null);
    setShowSuccess(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-[#C89F56] border-[3px] border-black rounded-[26px] sm:max-w-[750px] w-[calc(100%-2rem)] mx-auto max-h-[90vh] overflow-y-auto fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-0">
        <div className="p-6">
          <DialogHeader>
            <DialogTitle className="text-4xl font-bold text-center [font-family:'Baloo_2',Helvetica] text-white">
              Join Newsletter
            </DialogTitle>
          </DialogHeader>
          
          {!selectedLocation && !showSuccess && (
            <div className="bg-[#f6f0d5] rounded-[20px] p-6 text-center">
              <h3 className="text-2xl font-bold [font-family:'Baloo_2',Helvetica] text-[#C89F56] mb-6">
                Which location are you interested in?
              </h3>
            <div className="flex flex-col gap-4 justify-center items-center">
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={() => setSelectedLocation('san-diego')}
                  className="bg-[#2a5d67] hover:bg-[#1d4249] text-white rounded-[20px] border-2 border-black px-8 py-4 [font-family:'Baloo_2',Helvetica] font-bold text-xl transition-all duration-300 transform hover:scale-105"
                >
                  San Diego
                </button>
                <button
                  onClick={() => setSelectedLocation('orange-county')}
                  className="bg-[#d7795d] hover:bg-[#c25d41] text-white rounded-[20px] border-2 border-black px-8 py-4 [font-family:'Baloo_2',Helvetica] font-bold text-xl transition-all duration-300 transform hover:scale-105"
                >
                  Orange County
                </button>
              </div>
                <button
                  onClick={() => setSelectedLocation('be-in-the-know')}
                  className="bg-[#C89F56] hover:bg-[#b18c49] text-white rounded-[20px] border-2 border-black px-6 py-4 [font-family:'Baloo_2',Helvetica] font-bold text-xl transition-all duration-300 transform hover:scale-105"
                >
                  Keep Me Posted
                </button>
              </div>
            </div>
          )}

          {selectedLocation && !showSuccess && (
            <div className="flex flex-col sm:flex-row items-start sm:space-x-6 space-y-4 sm:space-y-0 bg-[#f6f0d5] rounded-[20px] p-6 mt-6">
              <img
                src="https://iili.io/3XBltBR.png"
                alt="Newsletter signup illustration showing a paper airplane"
                loading="lazy"
                decoding="async"
                className="w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] object-contain mx-auto sm:mx-0 flex-shrink-0"
              />
              <div className="flex-1 w-full">
                {selectedLocation === 'san-diego' ? (
                  <div id="mc_embed_shell">
                  <link href="//cdn-images.mailchimp.com/embedcode/classic-061523.css" rel="stylesheet" type="text/css" />
                  <style type="text/css">
                    {`
                      #mc_embed_signup{
                        background:#f6f0d5 !important; 
                        clear:left; 
                        font:14px Helvetica,Arial,sans-serif; 
                        width: 100% !important;
                        border: none !important;
                      }
                      #mc_embed_signup h2 {
                        font-family: 'Baloo 2', Helvetica !important;
                        font-weight: bold !important;
                        color: #2a5d67 !important;
                        font-size: 24px !important;
                        margin-bottom: 16px !important;
                      }
                      #mc_embed_signup .indicates-required {
                        font-family: 'Patrick Hand', Helvetica !important;
                        color: #2a5d67 !important;
                        font-size: 14px !important;
                      }
                      #mc_embed_signup .asterisk {
                        color: #d7795d !important;
                      }
                      #mc_embed_signup label {
                        font-family: 'Patrick Hand', Helvetica !important;
                        color: #2a5d67 !important;
                        font-size: 16px !important;
                        font-weight: normal !important;
                      }
                      #mc_embed_signup input[type="text"],
                      #mc_embed_signup input[type="email"],
                      #mc_embed_signup input[type="number"] {
                        border: 2px solid #2a5d67 !important;
                        border-radius: 8px !important;
                        padding: 8px 12px !important;
                        font-family: 'Patrick Hand', Helvetica !important;
                        font-size: 16px !important;
                        width: 100% !important;
                        box-sizing: border-box !important;
                        margin-bottom: 16px !important;
                      }
                      #mc_embed_signup input[type="text"]:focus,
                      #mc_embed_signup input[type="email"]:focus,
                      #mc_embed_signup input[type="number"]:focus {
                        border-color: #C89F56 !important;
                        outline: none !important;
                      }
                      #mc_embed_signup .button {
                        background-color: #2a5d67 !important;
                        border: 2px solid black !important;
                        border-radius: 20px !important;
                        color: white !important;
                        font-family: 'Baloo 2', Helvetica !important;
                        font-weight: bold !important;
                        font-size: 20px !important;
                        padding: 16px !important;
                        padding: 16px 16px !important;
                        width: 100% !important;
                        cursor: pointer !important;
                        transition: all 0.3s ease !important;
                        margin: 20px 0 32px 0 !important;
                        margin: 12px auto 32px auto !important;
                        min-height: 52px !important;
                        text-align: center !important;
                        vertical-align: middle !important;
                        line-height: 1.2 !important;
                        display: flex !important;
                        align-items: center !important;
                        justify-content: center !important;
                        box-sizing: border-box !important;
                        position: relative !important;
                      }
                      #mc_embed_signup .button input,
                      #mc_embed_signup .button * {
                        text-align: center !important;
                        margin: 0 auto !important;
                        display: block !important;
                        width: 100% !important;
                      }
                      #mc_embed_signup .button:hover {
                        background-color: #1d4249 !important;
                        transform: scale(1.02) !important;
                      }
                      #mc_embed_signup .mc-field-group {
                        margin-bottom: 16px !important;
                      }
                      #mc_embed_signup div.mce_inline_error {
                        background-color: #d7795d !important;
                        color: white !important;
                        border-radius: 8px !important;
                        padding: 8px !important;
                        margin-top: 4px !important;
                        font-family: 'Patrick Hand', Helvetica !important;
                      }
                      #mc_embed_signup_scroll {
                        padding-bottom: 40px !important;
                      }
                    `}
                  </style>
                  <div id="mc_embed_signup">
                    <form 
                      action="https://study.us2.list-manage.com/subscribe/post?u=c6eb1678fc547ca9e3efb3d6f&amp;id=2e70c821de&amp;f_id=006de6e3f0" 
                      method="post" 
                      id="mc-embedded-subscribe-form" 
                      name="mc-embedded-subscribe-form" 
                      className="validate" 
                      target="_blank"
                    >
                      <div id="mc_embed_signup_scroll">
                        <h2>Subscribe</h2>
                        <div className="indicates-required">
                          <span className="asterisk">*</span> indicates required
                        </div>
                        <div className="mc-field-group">
                          <label htmlFor="mce-FNAME">First Name <span className="asterisk">*</span></label>
                          <input type="text" name="FNAME" className="required text" id="mce-FNAME" required defaultValue="" />
                        </div>
                        <div className="mc-field-group">
                          <label htmlFor="mce-LNAME">Last Name </label>
                          <input type="text" name="LNAME" className=" text" id="mce-LNAME" defaultValue="" />
                        </div>
                        <div className="mc-field-group">
                          <label htmlFor="mce-EMAIL">Email Address <span className="asterisk">*</span></label>
                          <input type="email" name="EMAIL" className="required email" id="mce-EMAIL" required defaultValue="" />
                        </div>
                        <div className="mc-field-group">
                          <label htmlFor="mce-MMERGE3">Phone Number </label>
                          <input type="number" name="MMERGE3" className=" number" id="mce-MMERGE3" defaultValue="" />
                        </div>
                        <div hidden>
                          <input type="hidden" name="tags" value="1853334,1853469" />
                        </div>
                        <div id="mce-responses" className="clear">
                          <div className="response" id="mce-error-response" style={{display: 'none'}}></div>
                          <div className="response" id="mce-success-response" style={{display: 'none'}}></div>
                        </div>
                        <div aria-hidden="true" style={{position: 'absolute', left: '-5000px'}}>
                          <input type="text" name="b_c6eb1678fc547ca9e3efb3d6f_2e70c821de" tabIndex={-1} value="" />
                        </div>
                        <div className="clear">
                          <input type="submit" name="subscribe" id="mc-embedded-subscribe" className="button" value="Subscribe" />
                        </div>
                      </div>
                    </form>
                  </div>
                  </div>
                ) : (
                  selectedLocation === 'orange-county' ? (
                  <div id="mc_embed_shell">
                    <link href="//cdn-images.mailchimp.com/embedcode/classic-061523.css" rel="stylesheet" type="text/css" />
                    <style type="text/css">
                      {`
                        #mc_embed_signup{
                          background:#f6f0d5 !important; 
                          clear:left; 
                          font:14px Helvetica,Arial,sans-serif; 
                          width: 100% !important;
                          border: none !important;
                        }
                        #mc_embed_signup h2 {
                          font-family: 'Baloo 2', Helvetica !important;
                          font-weight: bold !important;
                          color: #2a5d67 !important;
                          font-size: 24px !important;
                          margin-bottom: 16px !important;
                        }
                        #mc_embed_signup .indicates-required {
                          font-family: 'Patrick Hand', Helvetica !important;
                          color: #2a5d67 !important;
                          font-size: 14px !important;
                        }
                        #mc_embed_signup .asterisk {
                          color: #d7795d !important;
                        }
                        #mc_embed_signup label {
                          font-family: 'Patrick Hand', Helvetica !important;
                          color: #2a5d67 !important;
                          font-size: 16px !important;
                          font-weight: normal !important;
                        }
                        #mc_embed_signup input[type="text"],
                        #mc_embed_signup input[type="email"],
                        #mc_embed_signup input[type="number"] {
                          border: 2px solid #2a5d67 !important;
                          border-radius: 8px !important;
                          padding: 8px 12px !important;
                          font-family: 'Patrick Hand', Helvetica !important;
                          font-size: 16px !important;
                          width: 100% !important;
                          box-sizing: border-box !important;
                          margin-bottom: 16px !important;
                        }
                        #mc_embed_signup input[type="text"]:focus,
                        #mc_embed_signup input[type="email"]:focus,
                        #mc_embed_signup input[type="number"]:focus {
                          border-color: #C89F56 !important;
                          outline: none !important;
                        }
                        #mc_embed_signup .button {
                          background-color: #2a5d67 !important;
                          border: 2px solid black !important;
                          border-radius: 20px !important;
                          color: white !important;
                          font-family: 'Baloo 2', Helvetica !important;
                          font-weight: bold !important;
                          font-size: 20px !important;
                          padding: 16px !important;
                          width: 100% !important;
                          cursor: pointer !important;
                          transition: all 0.3s ease !important;
                          margin: 12px auto 32px auto !important;
                          min-height: 52px !important;
                          text-align: center !important;
                          vertical-align: middle !important;
                          line-height: 1.2 !important;
                          display: flex !important;
                          align-items: center !important;
                          justify-content: center !important;
                          box-sizing: border-box !important;
                          position: relative !important;
                        }
                        #mc_embed_signup .button input,
                        #mc_embed_signup .button * {
                          text-align: center !important;
                          margin: 0 auto !important;
                          display: block !important;
                          width: 100% !important;
                        }
                        #mc_embed_signup .button:hover {
                          background-color: #1d4249 !important;
                          transform: scale(1.02) !important;
                        }
                        #mc_embed_signup .mc-field-group {
                          margin-bottom: 16px !important;
                        }
                        #mc_embed_signup div.mce_inline_error {
                          background-color: #d7795d !important;
                          color: white !important;
                          border-radius: 8px !important;
                          padding: 8px !important;
                          margin-top: 4px !important;
                          font-family: 'Patrick Hand', Helvetica !important;
                        }
                        #mc_embed_signup_scroll {
                          padding-bottom: 40px !important;
                        }
                      `}
                    </style>
                    <div id="mc_embed_signup">
                      <form 
                        action="https://study.us2.list-manage.com/subscribe/post?u=c6eb1678fc547ca9e3efb3d6f&id=2e70c821de&f_id=001ae6e3f0" 
                        method="post" 
                        id="mc-embedded-subscribe-form" 
                        name="mc-embedded-subscribe-form" 
                        className="validate" 
                        target="_blank"
                      >
                        <div id="mc_embed_signup_scroll">
                          <h2>Subscribe</h2>
                          <div className="indicates-required">
                            <span className="asterisk">*</span> indicates required
                          </div>
                          <div className="mc-field-group">
                            <label htmlFor="mce-FNAME-oc">First Name <span className="asterisk">*</span></label>
                            <input type="text" name="FNAME" className="required text" id="mce-FNAME-oc" required defaultValue="" />
                          </div>
                          <div className="mc-field-group">
                            <label htmlFor="mce-LNAME-oc">Last Name </label>
                            <input type="text" name="LNAME" className=" text" id="mce-LNAME-oc" defaultValue="" />
                          </div>
                          <div className="mc-field-group">
                            <label htmlFor="mce-EMAIL-oc">Email Address <span className="asterisk">*</span></label>
                            <input type="email" name="EMAIL" className="required email" id="mce-EMAIL-oc" required defaultValue="" />
                          </div>
                          <div className="mc-field-group">
                            <label htmlFor="mce-MMERGE3-oc">Phone Number </label>
                            <input type="number" name="MMERGE3" className=" number" id="mce-MMERGE3-oc" defaultValue="" />
                          </div>
                          <div hidden>
                            <input type="hidden" name="tags" value="1853487" />
                          </div>
                          <div id="mce-responses" className="clear">
                            <div className="response" id="mce-error-response" style={{display: 'none'}}></div>
                            <div className="response" id="mce-success-response" style={{display: 'none'}}></div>
                          </div>
                          <div aria-hidden="true" style={{position: 'absolute', left: '-5000px'}}>
                            <input type="text" name="b_c6eb1678fc547ca9e3efb3d6f_2e70c821de" tabIndex={-1} value="" />
                          </div>
                          <div className="clear">
                            <input type="submit" name="subscribe" id="mc-embedded-subscribe" className="button" value="Subscribe" />
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                ) : (
                  <div id="mc_embed_shell">
                    <link href="//cdn-images.mailchimp.com/embedcode/classic-061523.css" rel="stylesheet" type="text/css" />
                    <style type="text/css">
                      {`
                        #mc_embed_signup{
                          background:#f6f0d5 !important; 
                          clear:left; 
                          font:14px Helvetica,Arial,sans-serif; 
                          width: 100% !important;
                          border: none !important;
                        }
                        #mc_embed_signup h2 {
                          font-family: 'Baloo 2', Helvetica !important;
                          font-weight: bold !important;
                          color: #2a5d67 !important;
                          font-size: 24px !important;
                          margin-bottom: 16px !important;
                        }
                        #mc_embed_signup .indicates-required {
                          font-family: 'Patrick Hand', Helvetica !important;
                          color: #2a5d67 !important;
                          font-size: 14px !important;
                        }
                        #mc_embed_signup .asterisk {
                          color: #d7795d !important;
                        }
                        #mc_embed_signup label {
                          font-family: 'Patrick Hand', Helvetica !important;
                          color: #2a5d67 !important;
                          font-size: 16px !important;
                          font-weight: normal !important;
                        }
                        #mc_embed_signup input[type="text"],
                        #mc_embed_signup input[type="email"],
                        #mc_embed_signup input[type="number"] {
                          border: 2px solid #2a5d67 !important;
                          border-radius: 8px !important;
                          padding: 8px 12px !important;
                          font-family: 'Patrick Hand', Helvetica !important;
                          font-size: 16px !important;
                          width: 100% !important;
                          box-sizing: border-box !important;
                          margin-bottom: 16px !important;
                        }
                        #mc_embed_signup input[type="text"]:focus,
                        #mc_embed_signup input[type="email"]:focus,
                        #mc_embed_signup input[type="number"]:focus {
                          border-color: #C89F56 !important;
                          outline: none !important;
                        }
                        #mc_embed_signup .button {
                          background-color: #2a5d67 !important;
                          border: 2px solid black !important;
                          border-radius: 20px !important;
                          color: white !important;
                          font-family: 'Baloo 2', Helvetica !important;
                          font-weight: bold !important;
                          font-size: 20px !important;
                          padding: 16px !important;
                          width: 100% !important;
                          cursor: pointer !important;
                          transition: all 0.3s ease !important;
                          margin: 12px auto 32px auto !important;
                          min-height: 52px !important;
                          text-align: center !important;
                          vertical-align: middle !important;
                          line-height: 1.2 !important;
                          display: flex !important;
                          align-items: center !important;
                          justify-content: center !important;
                          box-sizing: border-box !important;
                          position: relative !important;
                        }
                        #mc_embed_signup .button input,
                        #mc_embed_signup .button * {
                          text-align: center !important;
                          margin: 0 auto !important;
                          display: block !important;
                          width: 100% !important;
                        }
                        #mc_embed_signup .button:hover {
                          background-color: #1d4249 !important;
                          transform: scale(1.02) !important;
                        }
                        #mc_embed_signup .mc-field-group {
                          margin-bottom: 16px !important;
                        }
                        #mc_embed_signup div.mce_inline_error {
                          background-color: #d7795d !important;
                          color: white !important;
                          border-radius: 8px !important;
                          padding: 8px !important;
                          margin-top: 4px !important;
                          font-family: 'Patrick Hand', Helvetica !important;
                        }
                        #mc_embed_signup_scroll {
                          padding-bottom: 40px !important;
                        }
                      `}
                    </style>
                    <div id="mc_embed_signup">
                      <form 
                        action="https://study.us2.list-manage.com/subscribe/post?u=c6eb1678fc547ca9e3efb3d6f&id=2e70c821de&f_id=0019e6e3f0" 
                        method="post" 
                        id="mc-embedded-subscribe-form" 
                        name="mc-embedded-subscribe-form" 
                        className="validate" 
                        target="_blank"
                      >
                        <div id="mc_embed_signup_scroll">
                          <h2>Subscribe</h2>
                          <div className="indicates-required">
                            <span className="asterisk">*</span> indicates required
                          </div>
                          <div className="mc-field-group">
                            <label htmlFor="mce-FNAME-bitk">First Name <span className="asterisk">*</span></label>
                            <input type="text" name="FNAME" className="required text" id="mce-FNAME-bitk" required defaultValue="" />
                          </div>
                          <div className="mc-field-group">
                            <label htmlFor="mce-LNAME-bitk">Last Name </label>
                            <input type="text" name="LNAME" className=" text" id="mce-LNAME-bitk" defaultValue="" />
                          </div>
                          <div className="mc-field-group">
                            <label htmlFor="mce-MMERGE4-bitk">City </label>
                            <input type="text" name="MMERGE4" className=" text" id="mce-MMERGE4-bitk" defaultValue="" />
                          </div>
                          <div className="mc-field-group">
                            <label htmlFor="mce-EMAIL-bitk">Email Address <span className="asterisk">*</span></label>
                            <input type="email" name="EMAIL" className="required email" id="mce-EMAIL-bitk" required defaultValue="" />
                          </div>
                          <div className="mc-field-group">
                            <label htmlFor="mce-MMERGE3-bitk">Phone Number </label>
                            <input type="number" name="MMERGE3" className=" number" id="mce-MMERGE3-bitk" defaultValue="" />
                          </div>
                          <div hidden>
                            <input type="hidden" name="tags" value="1853488" />
                          </div>
                          <div id="mce-responses" className="clear">
                            <div className="response" id="mce-error-response" style={{display: 'none'}}></div>
                            <div className="response" id="mce-success-response" style={{display: 'none'}}></div>
                          </div>
                          <div aria-hidden="true" style={{position: 'absolute', left: '-5000px'}}>
                            <input type="text" name="b_c6eb1678fc547ca9e3efb3d6f_2e70c821de" tabIndex={-1} value="" />
                          </div>
                          <div className="clear">
                            <input type="submit" name="subscribe" id="mc-embedded-subscribe" className="button" value="Subscribe" />
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                )
                )}
              </div>
            </div>
          )}

          {showSuccess && (
            <div className="bg-[#f6f0d5] rounded-[20px] p-6 text-center mt-6">
              <h3 className="text-2xl font-bold [font-family:'Baloo_2',Helvetica] text-[#2a5d67] mb-4">
                Welcome to The Social Study! 🎉
              </h3>
              <p className="text-xl [font-family:'Patrick_Hand',Helvetica] mb-6">
                Follow us on Instagram and TikTok for updates and glimpses of events you missed.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <a
                  href="https://www.instagram.com/thesocial.study/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[150px] h-[50px] flex items-center justify-center bg-[#d7795d] hover:bg-[#c25d41] text-white rounded-full border-2 border-black transition-all duration-300 transform hover:scale-105"
                >
                  <span className="text-lg font-bold [font-family:'Baloo_2',Helvetica]">Instagram</span>
                </a>
                <a
                  href="https://www.tiktok.com/@thesocial.study"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[120px] h-[50px] flex items-center justify-center bg-[#2a5d67] hover:bg-[#1d4249] text-white rounded-full border-2 border-black transition-all duration-300 transform hover:scale-105"
                >
                  <span className="text-lg font-bold [font-family:'Baloo_2',Helvetica]">TikTok</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}