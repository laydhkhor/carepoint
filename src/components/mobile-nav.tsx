import React from 'react';
import { Page } from '../types';

interface MobileNavProps {
  activeSection: string;
  onSectionNavigate: (event: React.MouseEvent<HTMLElement>, sectionId: string) => void;
  onNavigate: (page: Page) => void;
  onClose: () => void;
}

const links = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export default function MobileNav({ activeSection, onSectionNavigate, onNavigate, onClose }: MobileNavProps) {
  return (
    <div className="md:hidden bg-[#ffffff] border-t border-[#c2c6d4]/40 absolute w-full shadow-lg left-0 top-full animate-none">
      <nav className="flex flex-col py-4 px-6 gap-4">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(event) => {
              onSectionNavigate(event, link.id);
              onClose();
            }}
            className={`text-left py-1.5 transition-all font-semibold pl-2 border-l-2 text-sm ${
              activeSection === link.id
                ? 'text-[#0d9488] border-[#0d9488]'
                : 'text-[#424752] border-transparent'
            }`}
          >
            {link.label}
          </a>
        ))}

        <div className="border-t border-[#c2c6d4]/40 my-2 pt-4 flex flex-col gap-3">
          <button onClick={() => { onNavigate('login'); onClose(); }} className="text-[#0d9488] border border-[#0d9488] text-center px-4 py-2.5 rounded-lg font-semibold hover:bg-[#f0fdfa] transition-all">Sign In as Associate</button>
          <button onClick={() => { onNavigate('signup'); onClose(); }} className="bg-[#0d9488] text-white text-center px-4 py-2.5 rounded-lg font-semibold hover:bg-[#0f766e] transition-all">Register for Portal</button>
        </div>
      </nav>
    </div>
  );
}
