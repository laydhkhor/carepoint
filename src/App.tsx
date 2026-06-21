import { useState } from 'react';
import AppointmentBookingModal from './components/appointment-booking-modal';
import PublicLayout from './layout/public-layout';
import DashboardScreen from './screen/dashboard-screen';
import HomeScreen from './screen/home-screen';
import LoginScreen from './screen/login-screen';
import NotFoundScreen from './screen/not-found-screen';
import SignUpScreen from './screen/signup-screen';
import { Page } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [bookingDoctorName, setBookingDoctorName] = useState<string | null>(null);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const publicScreen = (() => {
    if (currentPage === 'home') {
      return <HomeScreen onBookAppointment={setBookingDoctorName} />;
    }

    if (currentPage === 'login') {
      return (
        <LoginScreen
          onNavigate={handleNavigate}
          onLoginSuccess={() => handleNavigate('dashboard')}
        />
      );
    }

    if (currentPage === 'signup') {
      return (
        <SignUpScreen
          onNavigate={handleNavigate}
          onSignUpSuccess={() => handleNavigate('dashboard')}
        />
      );
    }

    return <NotFoundScreen onNavigate={handleNavigate} />;
  })();

  return (
    <div id="carepoint-app-root" className="min-h-screen bg-[#f8f9ff] text-[#0b1c30]">
      {currentPage === 'dashboard' ? (
        <DashboardScreen onNavigate={handleNavigate} />
      ) : (
        <PublicLayout
          showChrome={currentPage === 'home'}
          onNavigate={handleNavigate}
          onBookAppointment={setBookingDoctorName}
        >
          {publicScreen}
        </PublicLayout>
      )}

      {bookingDoctorName !== null && (
        <AppointmentBookingModal
          initialDoctorName={bookingDoctorName}
          onClose={() => setBookingDoctorName(null)}
        />
      )}
    </div>
  );
}

