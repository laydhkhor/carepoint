import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';

export default function ContactSection() {
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  return (
        <section className="py-20 bg-white" id="contact">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="text-center max-w-2xl mx-auto mb-16 select-none">
              <span className="text-sm font-bold text-[#0d9488] bg-[#f0fdfa]/80 px-4 py-1.5 rounded-full inline-block uppercase tracking-wide border border-[#c2c6d4]/20 shadow-xs">
                Get In Touch
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b1c30] mt-4 mb-3 tracking-tight">
                Contact Us
              </h2>
              <p className="text-base text-[#424752] leading-relaxed">
                Have questions or need assistance? Reach out to us directly or find us on the map.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              
              {/* Left Column: Form */}
              <div className="lg:col-span-5 bg-[#f0fdfa]/40 border border-[#c2c6d4]/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-200/20 rounded-full blur-2xl pointer-events-none" />
                
                <div className="relative z-10 w-full">
                  <h3 className="text-xl font-bold text-[#0b1c30] mb-2 flex items-center gap-2">
                    <Mail className="w-5 h-5 text-[#0d9488]" /> Send Us a Message
                  </h3>
                  <p className="text-xs text-gray-500 mb-6">Our dedicated help desk will address your inquiry within 2 hours during active OPD hours.</p>

                  {contactSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-teal-50 border border-teal-200 text-teal-800 p-6 rounded-xl flex flex-col items-center text-center gap-3 py-10"
                    >
                      <div className="w-12 h-12 bg-teal-500/10 text-[#0d9488] rounded-full flex items-center justify-center font-bold text-xl mb-1 shadow-inner">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h4 className="font-bold text-lg text-[#0b1c30]">Inquiry Submitted!</h4>
                      <p className="text-xs text-gray-600 max-w-xs leading-relaxed">
                        Thank you, <strong className="text-teal-950 font-bold">{contactName}</strong>! Your inquiry is safely submitted. We will contact you at <strong className="text-teal-950 font-bold">{contactPhone}</strong> shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setContactSubmitted(false);
                          setContactName('');
                          setContactPhone('');
                          setContactEmail('');
                          setContactMessage('');
                        }}
                        className="mt-4 text-xs font-bold text-[#0D9488] hover:text-[#0F766E] underline cursor-pointer"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (contactName.trim() && contactPhone.trim() && contactMessage.trim()) {
                          setContactSubmitted(true);
                        }
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider mb-1.5">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Your Name (e.g., Sneha Datta)"
                          className="w-full bg-white border border-[#c2c6d4]/50 focus:border-[#0d9488] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#0d9488] transition-all placeholder:text-gray-400 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider mb-1.5">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          pattern="[0-9]{10}"
                          title="Please enter a valid 10-digit mobile number"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          placeholder="E.g., 9064045435"
                          className="w-full bg-white border border-[#c2c6d4]/50 focus:border-[#0d9488] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#0d9488] transition-all placeholder:text-gray-400 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider mb-1.5">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="yourname@gmail.com"
                          className="w-full bg-white border border-[#c2c6d4]/50 focus:border-[#0d9488] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#0d9488] transition-all placeholder:text-gray-400 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider mb-1.5">
                          Inquiry / Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="Details of your query or help you need..."
                          className="w-full bg-white border border-[#c2c6d4]/50 focus:border-[#0d9488] rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#0d9488] transition-all placeholder:text-gray-400 font-medium resize-none text-gray-700 leading-relaxed"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#0d9488] hover:bg-[#0f766e] text-white font-bold py-3 px-6 rounded-xl shadow-xs hover:shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                      >
                        <Send className="w-4 h-4" /> Send Request
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Right Column: Google Maps Location Frame */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="w-full h-full min-h-[350px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#c2c6d4]/30 shadow-xs relative bg-gray-100 flex items-stretch">
                  <iframe 
                    title="Carepoint Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3695.127498426027!2d87.9079361!3d22.2532454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02f688caebd9ab%3A0xe6bf44b486db8a2a!2sNandakumar%20Chorasta%20Bus%20Stand!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                    className="w-full h-full border-0 min-h-[350px]"
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Address details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#f0fdfa]/20 border border-[#c2c6d4]/20 p-4 rounded-xl flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#0d9488] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-sm text-[#0b1c30]">Carepoint Polyclinic Address</h4>
                      <p className="text-xs text-[#424752] mt-1 font-medium leading-relaxed">
                        High Road Chorasta, Nandakumar,<br />
                        Purba Medinipur, West Bengal - 721632
                      </p>
                    </div>
                  </div>
                  <div className="bg-[#f0fdfa]/20 border border-[#c2c6d4]/20 p-4 rounded-xl flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#0d9488] mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-sm text-[#0b1c30]">Emergency Hotline</h4>
                      <p className="text-xs text-[#0d9488] mt-1 font-bold">
                        📞 +91 7384672055 / 9064045435
                      </p>
                      <p className="text-[10px] text-gray-500 mt-1 font-semibold">
                        Open Daily: 8:00 AM - 9:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
  );
}

