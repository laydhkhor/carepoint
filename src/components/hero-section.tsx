import React, { useState } from 'react';
import { ArrowRight, Search, ShieldCheck, Stethoscope } from 'lucide-react';
import { Doctor } from '../types';

interface HeroSectionProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  filteredDoctors: Doctor[];
  onSectionNavigate: (event: React.MouseEvent<HTMLElement>, sectionId: string) => void;
}

export default function HeroSection({ searchQuery, setSearchQuery, filteredDoctors, onSectionNavigate }: HeroSectionProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const handleNavLinkClick = onSectionNavigate;

  return (
        <section id="home" className="relative z-30 w-full min-h-[85vh] flex items-center overflow-visible bg-[#dce9ff]">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src="/assets/carepointherobg.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.4] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d9488]/95 via-[#0d9488]/70 to-transparent mix-blend-multiply"></div>
            {/* Medical Pattern Overlay */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
          </div>

          {/* Content Container */}
          <div className="relative z-30 w-full px-6 md:px-10 max-w-7xl mx-auto py-16 md:py-24">
            <div className="max-w-2xl text-white">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#ffffff]/10 backdrop-blur-sm rounded-full text-xs font-semibold tracking-wider text-[#99f6e4] uppercase mb-4 animate-fade-in">
                <ShieldCheck className="w-3.5 h-3.5" /> High-End Polyclinic Healthcare
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
                Find the Right Care, <br/>
                <span className="text-[#f0fdfa]">Connect with Experts</span>
              </h1>
              <p className="text-lg md:text-xl text-[#99f6e4] mb-10 max-w-lg font-sans">
                Providing specialized, compassionate healthcare to the community of Purba Medinipur. Book your consultation easily online.
              </p>
              
              {/* Search Component (Glassmorphism) with Live Key Stroke Suggestions */}
              <div className="relative z-[100] w-full max-w-lg">
                {showSuggestions && searchQuery.trim() !== '' && (
                  <div 
                    className="fixed inset-0 z-[90] cursor-default" 
                    onClick={() => setShowSuggestions(false)}
                  />
                )}
                
                <div className="relative z-[110] w-full bg-white/95 backdrop-blur-md p-1.5 rounded-xl flex items-center shadow-lg border border-white/25">
                  <Search className="text-[#0d9488] ml-3 mr-2 w-5 h-5 flex-shrink-0" />
                  <div className="relative flex-1 min-w-0 flex items-center">
                    <input 
                      className="w-full bg-transparent border-none text-[#0b1c30] placeholder-[#424752]/70 focus:outline-none focus:ring-0 text-sm md:text-base py-3 pl-1 pr-10 font-medium" 
                      placeholder="Search specialties or doctor names..." 
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setShowSuggestions(true);
                      }}
                      onFocus={() => setShowSuggestions(true)}
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2 text-gray-400 hover:text-gray-600 p-2 focus:outline-none cursor-pointer font-bold text-sm z-10"
                        title="Clear Search"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  <a 
                    href="#doctors" 
                    onClick={(e) => handleNavLinkClick(e, 'doctors')}
                    className="bg-[#0d9488] text-white p-3 rounded-lg hover:bg-[#0f766e] transition-colors flex items-center justify-center flex-shrink-0"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>

                {showSuggestions && searchQuery.trim() !== '' && (
                  <div className="absolute left-0 right-0 top-full z-[120] mt-2 overflow-hidden rounded-xl border border-gray-100 bg-white text-[#0b1c30] shadow-2xl">
                    <div className="max-h-[60dvh] overflow-y-auto overscroll-contain sm:max-h-[70dvh] md:max-h-[640px]">
                      {filteredDoctors.length > 0 ? (
                        <>
                          <div className="px-4 py-2 border-b border-gray-100 bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                            Matching Specialists (Click to view)
                          </div>
                          {filteredDoctors.map((doc) => (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={(e) => {
                                setSearchQuery(doc.nameEn);
                                setShowSuggestions(false);
                                handleNavLinkClick(e as unknown as React.MouseEvent<HTMLAnchorElement>, 'doctors');
                              }}
                              className="w-full text-left px-4 py-2.5 hover:bg-[#f0fdfa]/60 active:bg-[#f0fdfa] flex items-center gap-3 transition-colors border-b border-gray-50 last:border-0 cursor-pointer"
                            >
                              {doc.avatar ? (
                                <img 
                                  src={doc.avatar} 
                                  alt={doc.nameEn} 
                                  referrerPolicy="no-referrer"
                                  className="w-10 h-10 rounded-full object-cover border border-[#0d9488]/10 flex-shrink-0"
                                />
                              ) : (
                                <div className="w-10 h-10 bg-[#f0fdfa] text-[#0d9488] border border-[#0d9488]/10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                                  {doc.nameEn.charAt(0)}
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <h4 className="font-bold text-xs text-[#0b1c30] truncate">{doc.name}</h4>
                                <p className="text-[11px] text-[#0d9488] font-semibold truncate">{doc.specialty}</p>
                              </div>
                            </button>
                          ))}
                        </>
                      ) : (
                        <div className="px-5 py-6 text-center text-gray-500 bg-white">
                          <Stethoscope className="w-8 h-8 text-gray-350 mx-auto mb-2" />
                          <p className="text-xs font-semibold text-gray-700">No doctor with that name found</p>
                          <p className="text-[10px] text-gray-400 mt-1">Try typing a specialisation like General or ENT</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Decorative Bottom Curve (Multi-layered moving wave pattern) */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0] translate-y-[2px] z-10 h-[50px] md:h-[100px]">
            {/* Background Wave (Slowest) */}
            <div className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-slow opacity-[0.25]">
              <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="w-full h-full fill-[#f0fdfa]">
                <path d="M0,60 C360,105 1080,15 1440,60 C1800,105 2520,15 2880,60 L2880,120 L0,120 Z"></path>
              </svg>
            </div>
            {/* Midground Wave (Medium speed) */}
            <div className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-mid opacity-[0.45]">
              <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="w-full h-full fill-[#f0fdfa]">
                <path d="M0,45 C360,90 1080,5 1440,45 C1800,90 2520,5 2880,45 L2880,120 L0,120 Z"></path>
              </svg>
            </div>
            {/* Foreground Wave (Fastest, full opacity to blend perfectly) */}
            <div className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-fast">
              <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="w-full h-full fill-[#f0fdfa]">
                <path d="M0,80 C360,115 1080,55 1440,80 C1800,115 2520,55 2880,80 L2880,120 L0,120 Z"></path>
              </svg>
            </div>
          </div>
        </section>
  );
}
