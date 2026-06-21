import { Calendar, CheckCircle2, ClipboardList, Stethoscope } from 'lucide-react';

export default function ServicesSection() {
  return (
        <section className="py-20 bg-[#f0fdfa]/30 relative z-20" id="services">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="text-center mb-16">
              <span className="text-sm font-bold text-[#0d9488] uppercase tracking-widest bg-[#f0fdfa] px-3 py-1 rounded-full">Patient-First Philosophy</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b1c30] mt-3 mb-4 tracking-tight">Why Choose Us</h2>
              <p className="text-base md:text-lg text-[#424752] max-w-2xl mx-auto">We combine advanced medical expertise with a patient-first approach to ensure you receive the highest standard of care.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {/* Feature Card 1 */}
              <div className="bg-[#ffffff] p-8 rounded-xl border border-[#c2c6d4]/30 shadow-sm hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#f0fdfa] rounded-full flex items-center justify-center mb-5 text-[#0d9488]">
                  <Stethoscope className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-[#0b1c30] mb-2">Expert Care</h3>
                <p className="text-sm text-[#424752] leading-relaxed">Highly qualified specialists across multiple health disciplines.</p>
              </div>
              
              {/* Feature Card 2 */}
              <div className="bg-[#ffffff] p-8 rounded-xl border border-[#c2c6d4]/30 shadow-sm hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#f0fdfa] rounded-full flex items-center justify-center mb-5 text-[#0d9488]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-[#0b1c30] mb-2">Trusted Doctors</h3>
                <p className="text-sm text-[#424752] leading-relaxed">Experienced professionals dedicated whole-heartedly to your wellbeing.</p>
              </div>
              
              {/* Feature Card 3 */}
              <div className="bg-[#ffffff] p-8 rounded-xl border border-[#c2c6d4]/30 shadow-sm hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#f0fdfa] rounded-full flex items-center justify-center mb-5 text-[#0d9488]">
                  <Calendar className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-[#0b1c30] mb-2">Easy Scheduling</h3>
                <p className="text-sm text-[#424752] leading-relaxed">Completely hassle-free, flexible appointment booking process.</p>
              </div>
              
              {/* Feature Card 4 */}
              <div className="bg-[#ffffff] p-8 rounded-xl border border-[#c2c6d4]/30 shadow-sm hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#f0fdfa] rounded-full flex items-center justify-center mb-5 text-[#0d9488]">
                  <ClipboardList className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-[#0b1c30] mb-2">Comprehensive Directory</h3>
                <p className="text-sm text-[#424752] leading-relaxed">Find the exact medical expert you need in just seconds.</p>
              </div>
            </div>
          </div>
        </section>
  );
}

