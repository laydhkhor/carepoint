import { ReactNode } from 'react';
import { useIsMobile } from '../../hooks/use-mobile';
import { Page } from '../types';
import DesktopLayout from './desktop-layout';
import MobileLayout from './mobile-layout';

interface PublicLayoutProps {
  children: ReactNode;
  showChrome: boolean;
  onNavigate: (page: Page) => void;
  onBookAppointment: (doctorName: string) => void;
}

export default function PublicLayout({ children, showChrome, onNavigate, onBookAppointment }: PublicLayoutProps) {
  const isMobile = useIsMobile();

  if (!showChrome) return <>{children}</>;

  const layoutProps = { onNavigate, onBookAppointment, children };
  return isMobile ? <MobileLayout {...layoutProps} /> : <DesktopLayout {...layoutProps} />;
}
