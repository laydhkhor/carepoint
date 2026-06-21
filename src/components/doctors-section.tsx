import { Clock, Stethoscope } from 'lucide-react';
import { Doctor } from '../types';

interface DoctorsSectionProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  filteredDoctors: Doctor[];
  onBookAppointment: (doctorName: string) => void;
}

export default function DoctorsSection({ searchQuery, setSearchQuery, filteredDoctors, onBookAppointment }: DoctorsSectionProps) {
  return (
        <section className="py-20 bg-[#f0fdfa]/40" id="doctors">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="text-center max-w-2xl mx-auto mb-16 select-none flex flex-col items-center gap-4">
              <div>
                <span className="text-sm font-bold text-[#0d9488] uppercase tracking-widest bg-white/80 px-4 py-1.5 rounded-full border border-[#c2c6d4]/20 inline-block text-center shadow-xs">
                  Purba Medinipur Clinic roster
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b1c30] mt-4 mb-3 tracking-tight">
                  Our Specialists
                </h2>
                <p className="text-base text-[#424752] leading-relaxed mx-auto max-w-2xl">
                  Connect with our outstanding team of experienced medical professionals.
                </p>
              </div>
              
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="bg-[#ffffff] border border-[#c2c6d4] text-[#0d9488] px-5 py-2 rounded-lg font-semibold hover:bg-[#f0fdfa] transition-all text-sm cursor-pointer mt-2 shadow-xs"
                >
                  Clear search filters
                </button>
              )}
            </div>

            {/* Empty State */}
            {filteredDoctors.length === 0 && (
              <div className="bg-white p-12 rounded-xl text-center shadow-sm border border-[#c2c6d4]/30 max-w-lg mx-auto">
                <Stethoscope className="w-12 h-12 text-[#727784] mx-auto mb-4" />
                <h3 className="text-lg font-bold text-[#0b1c30] mb-2">No doctors found</h3>
                <p className="text-sm text-[#424752] mb-4">We couldn't find matches for "{searchQuery}". Try searching for 'General', 'ENT', or 'Dermatologist'.</p>
                <button onClick={() => setSearchQuery('')} className="bg-[#0d9488] text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#0f766e] transition-colors cursor-pointer">Show All Doctors</button>
              </div>
            )}

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDoctors.map((doc) => (
                <div key={doc.id} className="bg-[#ffffff] rounded-xl border border-[#c2c6d4]/20 shadow-sm overflow-hidden hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col">
                  <div className="p-6 flex-grow flex flex-col items-center text-center relative">
                    
                    {/* Background Accent */}
                    <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#b2f5ea]/60 to-transparent z-0"></div>
                    
                    {doc.avatar ? (
                      <img 
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm mb-4 relative z-10" 
                        alt={doc.name} 
                        src={doc.avatar} 
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-[#b2f5ea] text-[#0d9488] flex items-center justify-center text-2xl font-bold border-4 border-white shadow-sm mb-4 relative z-10 uppercase">
                        {doc.name.split(' ').slice(-1)[0].slice(0, 2)}
                      </div>
                    )}
                    
                    <div className="z-10 flex flex-col items-center mb-1.5 min-h-[3.5rem] justify-center text-center">
                      <h3 className="text-lg font-bold text-[#0b1c30] leading-snug">
                        {doc.nameEn || doc.name}
                      </h3>
                      {doc.nameBn && (
                        <span className="text-sm font-semibold text-[#0d9488] mt-1 block">
                          {doc.nameBn}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-[#0d9488] bg-[#f0fdfa] px-3 py-1 rounded-full mb-3 z-10 tracking-wide uppercase">{doc.specialty}</p>
                    
                    <div className="text-sm text-[#424752] mb-5 flex-grow font-medium leading-relaxed">
                      <p>{doc.degree}</p>
                      {doc.experience && <p className="mt-1 text-xs text-[#727784] font-normal italic">{doc.experience}</p>}
                    </div>

                    <div className="w-full pt-4 border-t border-[#c2c6d4]/30 mt-auto flex flex-col gap-3">
                      <div className="flex justify-between items-start text-xs text-[#424752] font-semibold gap-2 bg-[#f0fdfa]/50 p-2.5 rounded-lg border border-[#c2c6d4]/20 w-full">
                        <div className="flex gap-2 min-w-0 items-start">
                          <Clock className="w-3.5 h-3.5 text-[#0d9488] flex-shrink-0 mt-0.5" />
                          <div className="flex flex-col text-left">
                            <span className="text-[11px] font-bold text-[#0b1c30]">
                              {doc.availableTimeEn || doc.availableTime}
                            </span>
                            {doc.availableTimeBn && (
                              <span className="text-xs text-[#0f766e] font-semibold mt-1">
                                {doc.availableTimeBn}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className={`flex items-center gap-1 flex-shrink-0 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                          doc.availableTime?.includes('প্রতিদিন') || doc.availableTime?.includes('Daily') || doc.availableTime?.includes('Every Day') 
                            ? 'bg-emerald-50 text-[#006e1c]' 
                            : 'bg-amber-50 text-amber-700'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            doc.availableTime?.includes('প্রতিদিন') || doc.availableTime?.includes('Daily') || doc.availableTime?.includes('Every Day') 
                              ? 'bg-[#006e1c]' 
                              : 'bg-amber-500'
                          }`} />
                          {doc.availableTime?.includes('প্রতিদিন') || doc.availableTime?.includes('Daily') || doc.availableTime?.includes('Every Day') ? 'Daily' : 'Weekly'}
                        </span>
                      </div>
                      <button 
                        onClick={() => onBookAppointment(doc.name)}
                        className="block w-full bg-[#0d9488] text-white text-center py-2.5 rounded-lg text-sm font-semibold hover:bg-[#0f766e] active:scale-98 transition-all cursor-pointer"
                      >
                        Book Consultation
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
  );
}

