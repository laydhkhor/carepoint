import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Clock, MapPin, Phone, ShieldCheck, Stethoscope, X } from 'lucide-react';
import { DOCTORS } from '../mockData';

interface AppointmentBookingModalProps {
  initialDoctorName: string;
  onClose: () => void;
}

export default function AppointmentBookingModal({ initialDoctorName, onClose }: AppointmentBookingModalProps) {
  const [selectedDoctorName, setSelectedDoctorName] = useState(initialDoctorName || DOCTORS[0].name);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-06-23');
  const [bookingTime, setBookingTime] = useState('03:30 PM');

  const handleBookingSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) return;
    setBookingSuccess(true);
  };

  return (
        <div id="booking-modal-overlay" className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          
          <div id="booking-modal-card" className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-[#c2c6d4]/30 relative animate-scale-up">
            
            {/* Header branding */}
            <div className="bg-[#003f87] text-white px-6 py-5 flex justify-between items-center relative">
              <div className="flex items-center gap-2">
                <Stethoscope className="w-5 h-5" />
                <span className="font-bold text-sm uppercase tracking-wider">Book Consultation</span>
              </div>
              <button 
                onClick={onClose}
                className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingSuccess ? (
              /* Success Panel */
              <div className="p-8 text-center space-y-5">
                <div className="w-16 h-16 bg-[#006e1c]/10 text-[#006e1c] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-[#0b1c30]">Appointment Scheduled!</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-sans">
                    Thank you, <span className="font-bold text-[#0b1c30]">{patientName}</span>. Your request has been posted successfully. Our Nandakumar receptionist will call you shortly to confirm the exact queue timing.
                  </p>
                </div>

                {/* Displaying clinic credentials for easy user reach */}
                <div className="bg-[#f8f9ff] border border-gray-150 p-4 rounded-2xl text-left text-xs space-y-3 font-sans">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#003f87] mt-0.5 flex-shrink-0" />
                    <p className="text-gray-600 font-medium">High Road Chorasta, Nandakumar, Purba Medinipur, WB</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#003f87] flex-shrink-0" />
                    <p className="text-[#003f87] font-bold">7384672055 / 9064045435</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#003f87] flex-shrink-0" />
                    <p className="text-gray-600 font-semibold">{bookingDate} • {bookingTime}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={onClose}
                    className="w-full bg-[#003f87] text-white font-bold py-3 px-4 rounded-xl text-sm hover:bg-[#0056b3] transition-all"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              /* Booking Form */
              <form onSubmit={handleBookingSubmit} className="p-6 space-y-4">
                
                {/* Intro warning/note */}
                <div className="bg-[#eff4ff] p-3 rounded-2xl border border-[#d3e4fe]">
                  <p className="text-[11px] leading-relaxed text-[#003f87] font-semibold flex items-start gap-1">
                    <ShieldCheck className="w-4 h-4 flex-shrink-0 text-[#003f87]" /> No pre-payment is required to schedule. Simply complete this reservation, and pay via Cash/UPI directly at the clinic.
                  </p>
                </div>

                {/* Doctor Select drop-down */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider" htmlFor="doctor-select">
                    Specialist Doctor
                  </label>
                  <select 
                    id="doctor-select"
                    value={selectedDoctorName}
                    onChange={(e) => setSelectedDoctorName(e.target.value)}
                    className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#003f87] focus:ring-1 focus:ring-[#003f87] rounded-xl px-4 py-2.5 text-xs text-[#0b1c30] focus:outline-none"
                  >
                    {DOCTORS.map(d => (
                      <option key={d.id} value={d.name}>{d.name} ({d.specialty})</option>
                    ))}
                  </select>
                </div>

                {/* Patient Name */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider" htmlFor="patient-name">
                    Patient Full Name
                  </label>
                  <input 
                    id="patient-name"
                    type="text"
                    required
                    placeholder="Enter patient name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#003f87] focus:ring-1 focus:ring-[#003f87] rounded-xl px-4 py-2.5 text-xs text-[#0b1c30] focus:outline-none"
                  />
                </div>

                {/* Patient Phone and Age Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider" htmlFor="patient-phone">
                      Contact Phone
                    </label>
                    <input 
                      id="patient-phone"
                      type="tel"
                      required
                      placeholder="e.g. 9064045435"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#003f87] focus:ring-1 focus:ring-[#003f87] rounded-xl px-4 py-2.5 text-xs text-[#0b1c30] focus:outline-none"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider" htmlFor="patient-age">
                      Patient Age (Optional)
                    </label>
                    <input 
                      id="patient-age"
                      type="number"
                      placeholder="e.g. 35"
                      value={patientAge}
                      onChange={(e) => setPatientAge(e.target.value)}
                      className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#003f87] focus:ring-1 focus:ring-[#003f87] rounded-xl px-4 py-2.5 text-xs text-[#0b1c30] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Date & Time Slot Input */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider" htmlFor="booking-date">
                      Preferred Date
                    </label>
                    <input 
                      id="booking-date"
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#003f87] focus:ring-1 focus:ring-[#003f87] rounded-xl px-4 py-2.5 text-xs text-[#0b1c30] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider" htmlFor="booking-time">
                      Preferred Time Slot
                    </label>
                    <input 
                      id="booking-time"
                      type="text"
                      required
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#003f87] focus:ring-1 focus:ring-[#003f87] rounded-xl px-4 py-2.5 text-xs text-[#0b1c30] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full bg-[#003f87] hover:bg-[#0056b3] text-white font-bold py-3 px-4 rounded-xl text-sm shadow-md active:scale-98 transition-all flex items-center justify-center gap-1.5"
                  >
                    Confirm Appointment Reservation <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
  );
}

