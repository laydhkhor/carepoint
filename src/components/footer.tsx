import { Globe, MapPin, Phone, Share2 } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
      <footer className="w-full bg-[#115e59] text-[#eaf1ff] pt-20 pb-8 border-t border-[#c2c6d4]/20">
        <div className="w-full px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-white/10 pb-12">
            
            {/* Brand & Address */}
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center p-2.5 bg-white text-[#0d9488] rounded-xl shadow-md">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6 text-[#0d9488] animate-pulse">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m-8-8h16M12 8c4-4 8 0 0 10-8-10-4-14 0-10z" />
                  </svg>
                </div>
                <span className="text-2xl font-black tracking-tight text-white">Carepoint Polyclinic</span>
              </div>
              <p className="text-sm text-[#ccfbf1]/80 max-w-sm font-sans leading-relaxed">
                Providing state-of-the-art diagnostic services and high-fidelity specialist care to the citizens of West Bengal.
              </p>
              <div className="space-y-3 font-sans text-sm">
                <div className="flex items-start gap-3 text-[#eaf1ff]/90">
                  <MapPin className="w-5 h-5 text-[#ccfbf1] mt-0.5 flex-shrink-0" />
                  <p>High Road Chorasta, Nandakumar<br/>Purba Medinipur, West Bengal</p>
                </div>
                <div className="flex items-center gap-3 text-[#eaf1ff]/90">
                  <Phone className="w-5 h-5 text-[#ccfbf1] flex-shrink-0" />
                  <p>7384672055 / 9064045435</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-bold text-base mb-6 tracking-wide">Quick Links</h4>
              <ul className="space-y-3 text-sm font-semibold">
                <li><button onClick={() => onNavigate('home')} className="text-[#ccfbf1]/80 hover:text-white transition-colors cursor-pointer">Home</button></li>
                <li><a href="#services" className="text-[#ccfbf1]/80 hover:text-white transition-colors">Our Services</a></li>
                <li><a href="#doctors" className="text-[#ccfbf1]/80 hover:text-white transition-colors">Doctors List</a></li>
                <li><a href="#about" className="text-[#ccfbf1]/80 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#contact" className="text-[#ccfbf1]/80 hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Public Information */}
            <div>
              <h4 className="text-white font-bold text-base mb-6 tracking-wide">Patient Advisory</h4>
              <ul className="space-y-3 text-sm font-semibold">
                <li><a href="#services" className="text-[#ccfbf1]/80 hover:text-white transition-colors">Our Polyclinic Services</a></li>
                <li><a href="#doctors" className="text-[#ccfbf1]/80 hover:text-white transition-colors">OPD Specialities Schedule</a></li>
                <li><a href="#about" className="text-[#ccfbf1]/80 hover:text-white transition-colors">Community Mission & Health</a></li>
                <li><a href="#faq" className="text-[#ccfbf1]/80 hover:text-white transition-colors">Diagnostics Help & Guidelines</a></li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-[#ccfbf1]/60">
            <p>© 2024 Carepoint Polyclinic. All Rights Reserved. Committed to West Bengal's Health.</p>
            <div className="flex gap-4">
              <span className="hover:text-white cursor-pointer transition-colors"><Globe className="w-4 h-4" /></span>
              <span className="hover:text-white cursor-pointer transition-colors"><Share2 className="w-4 h-4" /></span>
            </div>
          </div>
        </div>
      </footer>
  );
}
