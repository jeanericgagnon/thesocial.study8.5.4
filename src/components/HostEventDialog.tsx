import React, { useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { loadHubspotScript } from '../utils/hubspotLoader';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

interface HostEventDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function HostEventDialog({ open, onOpenChange }: HostEventDialogProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<'san-diego' | 'orange-county' | null>(null);

  const onFormSubmit = useCallback(() => {
    setShowSuccess(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, [setShowSuccess]);

  useEffect(() => {
    if (open && selectedLocation) {
      loadHubspotScript().then(() => {
        if (window.hbspt) {
          const formId = selectedLocation === 'san-diego' 
            ? 'b0000866-2430-4ab0-a65b-97a1227c7ee0'
            : '8d103262-de08-4d75-862b-064cf672d04a';
          
          window.hbspt.forms.create({
            region: "na1",
            portalId: "49143429",
            formId: formId,
            target: '#hostEventForm',
            onFormSubmitted: onFormSubmit
          });
        }
      }).catch(console.error);

      return () => {
        const formContainer = document.getElementById('hostEventForm');
        if (formContainer) {
          formContainer.innerHTML = '';
        }
      };
    }
  }, [open, selectedLocation, onFormSubmit]);

  const handleClose = () => {
    setSelectedLocation(null);
    setShowSuccess(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-[#C89F56] border-[3px] border-black rounded-[26px] sm:max-w-[750px] w-[calc(100%-2rem)] mx-auto max-h-[90vh] overflow-y-auto fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <DialogHeader>
          <DialogTitle className="text-4xl font-bold text-center [font-family:'Baloo_2',Helvetica] text-white">
            Host an Event
          </DialogTitle>
        </DialogHeader>
        
        {!selectedLocation && !showSuccess && (
          <div className="bg-[#f6f0d5] rounded-[20px] p-6 text-center">
            <h3 className="text-2xl font-bold [font-family:'Baloo_2',Helvetica] text-[#C89F56] mb-6">
              Which location would you like to host an event in?
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
          </div>
        )}
        {selectedLocation && !showSuccess && (
          <div className="flex flex-col sm:flex-row items-center sm:space-x-6 space-y-4 sm:space-y-0 bg-[#f6f0d5] rounded-[20px] p-4">
          <img
            src="/projector.png"
            alt="Illustration of a projector for hosting events"
            loading="lazy"
            decoding="async"
            className="w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] object-contain"
          />
          <div className="flex-1 relative">
            <div id="hostEventForm" className="relative z-10" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-[#f6f0d5] z-20" />
          </div>
        </div>
        )}

        {showSuccess && (
          <div className="bg-[#f6f0d5] rounded-[20px] p-6 text-center">
            <h3 className="text-2xl font-bold [font-family:'Baloo_2',Helvetica] text-[#C89F56] mb-4">
              Venue Request Received! 🎯
            </h3>
            <p className="text-lg [font-family:'Patrick_Hand',Helvetica] mb-4">
              Thanks for offering your space! We're always on the hunt for unique venues to host our thought-provoking talks.
            </p>
            <p className="text-lg [font-family:'Patrick_Hand',Helvetica]">
              We'll be in touch soon to discuss the possibilities! 🍻
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}