import React, { useState } from 'react';
import AboutSection from '../components/about-section';
import ContactSection from '../components/contact-section';
import DoctorsSection from '../components/doctors-section';
import FaqSection from '../components/faq-section';
import HeroSection from '../components/hero-section';
import ServicesSection from '../components/services-section';
import TestimonialsSection from '../components/testimonials-section';
import { DOCTORS } from '../mockData';

interface HomeScreenProps {
  onBookAppointment: (doctorName: string) => void;
}

export default function HomeScreen({ onBookAppointment }: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredDoctors = DOCTORS.filter((doctor) =>
    doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSectionNavigate = (event: React.MouseEvent<HTMLElement>, id: string) => {
    event.preventDefault();
    const element = document.getElementById(id);
    if (!element) return;

    const headerOffset = 80;
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({ top: elementPosition - headerOffset, behavior: 'smooth' });
  };

  return (
    <>
      <HeroSection
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filteredDoctors={filteredDoctors}
        onSectionNavigate={handleSectionNavigate}
      />
      <ServicesSection />
      <DoctorsSection
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filteredDoctors={filteredDoctors}
        onBookAppointment={onBookAppointment}
      />
      <AboutSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
