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

interface CityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CityDialog({ open, onOpenChange }: CityDialogProps) {
  const [showSuccess, setShowSuccess] = useState(false);

  const onFormSubmit = useCallback(() => {
    setShowSuccess(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, [setShowSuccess]);

  useEffect(() => {
    if (open) {
      loadHubspotScript().then(() => {
        if (window.hbspt?.forms?.create && document.getElementById('cityForm')) {
          window.hbspt.forms.create({
            region: "na1",
            portalId: "49143429",
            formId: "2f792adc-cf3e-4361-8889-b5c5913463e7",
            target: '#cityForm',
            onFormSubmitted: onFormSubmit
          });
        }
      }).catch(console.error);

      return () => {
        const formContainer = document.getElementById('cityForm');
        if (formContainer) {
          formContainer.innerHTML = '';
        }
      };
    }
  }, [open, onFormSubmit]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#3b2f2f] border-[3px] border-black rounded-[26px] sm:max-w-[750px] w-[calc(100%-2rem)] mx-auto max-h-[90vh] overflow-y-auto fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <DialogHeader>
          <DialogTitle className="text-4xl font-bold text-center [font-family:'Baloo_2',Helvetica] text-white">
            Bring to Your City
          </DialogTitle>
        </DialogHeader>
        <div className={`flex flex-col sm:flex-row items-center sm:space-x-6 space-y-4 sm:space-y-0 bg-[#f6f0d5] rounded-[20px] p-4 ${showSuccess ? 'hidden' : ''}`}>
          <img
            src="https://iili.io/3XBHx2e.png"
            alt="Illustration of a city skyline for venue requests"
            loading="lazy"
            decoding="async"
            className="w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] object-contain"
          />
          <div className="flex-1 relative">
            <div id="cityForm" className="relative z-10" />
            <div className="absolute bottom-[-10px] left-0 right-0 h-[101px] bg-[#f6f0d5] z-20" />
          </div>
        </div>
        {showSuccess && (
          <div className="bg-[#f6f0d5] rounded-[20px] p-6 text-center">
            <h3 className="text-2xl font-bold [font-family:'Baloo_2',Helvetica] text-[#3b2f2f] mb-4">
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