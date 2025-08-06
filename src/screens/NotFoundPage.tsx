import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f6f0d5] flex items-center justify-center p-4 relative overflow-hidden">
      <Helmet>
        <title>404 - Page Not Found | The Social Study</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="robots" content="noindex, follow" />
        <meta name="description" content="Page not found. Return to The Social Study homepage for thought-provoking talks and events." />
        <link rel="canonical" href="https://thesocial.study" />
      </Helmet>
      
      <div className="text-center relative z-10">
        <img
          src="https://iili.io/3XqiVIe.png"
          alt="404 Globe"
          className="w-[200px] h-[200px] mx-auto mb-8 animate-[bounce_2s_infinite] transform hover:rotate-180 transition-transform duration-500"
        />
        <h1 className="text-4xl font-bold [font-family:'Baloo_2',Helvetica] text-[#592d10] mb-4">
          Oops! Wrong Bar 🍺
        </h1>
        <p className="text-2xl [font-family:'Patrick_Hand',Helvetica] mb-8 text-[#2a5d67]">
          This round's on us – let's get you back to the main event!
        </p>
        <button
          onClick={() => navigate('/')}
          className="bg-[#d7795d] text-white px-8 py-4 rounded-[26px] font-bold [font-family:'Baloo_2',Helvetica] text-xl border-[3px] border-black hover:bg-[#c25d41] transform hover:scale-105 transition-all duration-300"
        >
          Back to the main stage
        </button>
      </div>
    </div>
  );
};