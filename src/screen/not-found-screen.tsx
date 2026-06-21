import React from 'react';
import { Stethoscope, Home, AlertCircle } from 'lucide-react';

interface NotFoundScreenProps {
  onNavigate: (page: 'home' | 'dashboard' | 'login' | 'signup' | 'notfound') => void;
}

export default function NotFoundScreen({ onNavigate }: NotFoundScreenProps) {
  return (
    <div id="notfound-page" className="min-h-screen bg-[#f8f9ff] flex flex-col justify-center items-center p-6 text-center font-sans">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-lg border border-[#c2c6d4]/30 space-y-6">
        
        {/* Brand logo */}
        <div className="flex justify-center items-center gap-2 mb-4">
          <div className="p-2 bg-[#003f87] text-white rounded-lg">
            <Stethoscope className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-[#003f87]">Carepoint</span>
        </div>

        {/* Warning Icon */}
        <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mx-auto">
          <AlertCircle className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-[#0b1c30] tracking-tight">404 Error</h1>
          <p className="text-base text-[#424752] font-semibold">Page Not Found</p>
          <p className="text-sm text-[#727784] leading-relaxed">
            The page you are looking for does not exist or has been relocated within the Polyclinic network.
          </p>
        </div>

        {/* Home Button */}
        <button
          onClick={() => onNavigate('home')}
          className="w-full bg-[#003f87] hover:bg-[#0056b3] text-white py-3 px-4 rounded-xl text-sm font-bold shadow-sm flex items-center justify-center gap-2 transition-all mt-4"
        >
          <Home className="w-4 h-4" /> Go back to Medical Landing Page
        </button>
      </div>
    </div>
  );
}
