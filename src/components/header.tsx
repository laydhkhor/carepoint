import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Page } from '../types';
import DesktopNav from './desktop-nav';
import MobileNav from './mobile-nav';

interface HeaderProps {
  variant: 'desktop' | 'mobile';
  onNavigate: (page: Page) => void;
  onBookAppointment: (doctorName: string) => void;
}

export default function Header({ variant, onNavigate, onBookAppointment }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const isManualScrollRef = useRef(false);

  useEffect(() => {
    const sections = ['home', 'services', 'doctors', 'about', 'contact'];
    const observers = sections.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !isManualScrollRef.current) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-30% 0px -40% 0px', threshold: 0 },
      );
      observer.observe(element);
      return observer;
    });

    return () => observers.forEach((observer) => observer?.disconnect());
  }, []);

  const handleSectionNavigate = (event: React.MouseEvent<HTMLElement>, id: string) => {
    event.preventDefault();
    isManualScrollRef.current = true;
    setActiveSection(id);

    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - headerOffset, behavior: 'smooth' });
    }

    setTimeout(() => {
      isManualScrollRef.current = false;
    }, 850);
  };

  return (
    <header className="fixed inset-x-0 top-0 w-full z-50 bg-[#ffffff]/90 backdrop-blur-md border-b border-[#c2c6d4]/40 transition-all duration-300" id="main-header">
      <div className="flex justify-between items-center w-full px-4 md:px-10 py-4">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#0d9488] to-[#0f766e] text-white rounded-xl shadow-md border border-[#ffffff]/15">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-white animate-pulse" style={{ animationDuration: '3s' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m-8-8h16M12 8c4-4 8 0 0 10-8-10-4-14 0-10z" />
            </svg>
          </div>
          <span className="text-xl md:text-2xl font-black bg-gradient-to-r from-[#0d9488] to-[#0f766e] bg-clip-text text-transparent tracking-tight">Carepoint</span>
        </button>

        {variant === 'desktop' && (
          <DesktopNav activeSection={activeSection} onSectionNavigate={handleSectionNavigate} />
        )}

        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('login')} className="hidden sm:inline-flex text-[#0d9488] hover:text-[#0f766e] font-semibold px-4 py-2 transition-all">
            Sign In
          </button>
          <button
            onClick={() => onBookAppointment('')}
            className="bg-[#0d9488] text-white hover:bg-[#0f766e] active:scale-95 px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all"
          >
            Book Now
          </button>

          {variant === 'mobile' && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#0b1c30] p-2 hover:bg-[#f0fdfa] rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          )}
        </div>
      </div>

      {variant === 'mobile' && mobileMenuOpen && (
        <MobileNav
          activeSection={activeSection}
          onSectionNavigate={handleSectionNavigate}
          onNavigate={onNavigate}
          onClose={() => setMobileMenuOpen(false)}
        />
      )}
    </header>
  );
}
