import { ReactNode } from 'react';
import Footer from '../components/footer';
import Header from '../components/header';
import { Page } from '../types';

interface MobileLayoutProps {
  children: ReactNode;
  onNavigate: (page: Page) => void;
  onBookAppointment: (doctorName: string) => void;
}

export default function MobileLayout({ children, onNavigate, onBookAppointment }: MobileLayoutProps) {
  return (
    <div id="landing-page" className="bg-[#f0fdfa]/30 text-[#0b1c30] font-sans antialiased overflow-x-hidden selection:bg-[#0d9488]/20 selection:text-[#0d9488]">
      <Header variant="mobile" onNavigate={onNavigate} onBookAppointment={onBookAppointment} />
      <main className="pt-16">{children}</main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
