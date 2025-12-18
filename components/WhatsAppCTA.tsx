import React from 'react';
import { MessageCircle } from 'lucide-react';

export const WhatsAppCTA: React.FC = () => {
  return (
    <a
      href="https://wa.me/989360339494"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg z-50 flex items-center gap-3 transition-all transform hover:scale-105 group"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="font-medium pr-1 hidden group-hover:inline-block whitespace-nowrap">
        Open WhatsApp for final CIF price confirmation
      </span>
    </a>
  );
};