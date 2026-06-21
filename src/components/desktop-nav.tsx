import React from 'react';

interface DesktopNavProps {
  activeSection: string;
  onSectionNavigate: (event: React.MouseEvent<HTMLElement>, sectionId: string) => void;
}

const links = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export default function DesktopNav({ activeSection, onSectionNavigate }: DesktopNavProps) {
  return (
    <nav className="hidden md:flex items-center gap-6 lg:gap-8">
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          onClick={(event) => onSectionNavigate(event, link.id)}
          className={`pb-0.5 transition-all outline-none font-semibold border-b-2 text-sm ${
            activeSection === link.id
              ? 'text-[#0d9488] border-[#0d9488]'
              : 'text-[#424752] border-transparent hover:text-[#0d9488]'
          }`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
