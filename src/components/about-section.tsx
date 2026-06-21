export default function AboutSection() {
  return (
        <section className="py-20 bg-[#ffffff] overflow-hidden" id="about">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              
              {/* Image Grid */}
              <div className="grid grid-cols-2 gap-4 relative">
                <div className="absolute -top-10 -left-10 w-44 h-44 bg-[#f0fdfa] rounded-full blur-3xl opacity-60 z-0"></div>
                <img 
                  className="rounded-2xl shadow-sm object-cover w-full h-56 relative z-10 hover:scale-102 transition-transform" 
                  alt="Modern Facility Interior" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrT02sIPR0BGJ8Wtg_ZeuPAeb0PWap6IeDL5Ujib3Z8DXC8ZVhBJhrh3ZlEoSNZRcQgPfR0otuS-4UphjGoqBb2ynDBKw97vWN_1w_DEGhMK_w0c_G60WCaEhJBcZpHAk2FAvtd_5SjI5bx6C8mTQd0JFpUx1g3rsqOeOkNp0Yejum-ufNPG7efQqWJ1rhYxTAk8ckiJU5S8HNBOzNtgH_bpnhVST5VQzE7bFB1bn5jO_tdLAEhgcUuUEI8oe8ps1k2OL593rfAzS6" 
                />
                <img 
                  className="rounded-2xl shadow-sm object-cover w-full h-56 mt-8 relative z-10 hover:scale-102 transition-transform" 
                  alt="Precise Diagnostics" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPDdkeGyo-IDZo_5Slw5nA-DeIuTzuCF4VAOh9XmaHxYWB2ZaZZywh5BB9R4iXEIpRVb48D2Wuxj306fl6fdd0JSho6SJjeZz_6FAFuEaDz9TVXmAfFKywoR-DC11DMmC_SPk1S2kkUt7u2mnvIjRKu4OHgq8xo04lpDw2D9t9zcd90t6eZT4mvc0YIHiBq_PgDMQvTOHBcWvCZciL2jE3qtZJ6XmqNOBlZw8cYbLibP1RbPmiHJWk2BuWktx2YMtSNvfjvOgxzBl7" 
                />
              </div>

              {/* Content */}
              <div className="lg:pl-6">
                <span className="text-sm font-bold text-[#0d9488] uppercase tracking-wider">Health Excellence in West Bengal</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b1c30] mt-3 mb-6 tracking-tight">Committed to Purba Medinipur</h2>
                <div className="space-y-6 text-[#424752] leading-relaxed text-sm md:text-base">
                  <p>
                    Carepoint Polyclinic's mission is to simplify healthcare access, providing medical diagnostics and expert consultations under one roof. We understand the challenges of finding specialized care, and we strive to bring top-tier medical professionals to the heart of Nandakumar.
                  </p>
                  <p>
                    Located at High Road Chorasta, Nandakumar, our facility is equipped to handle a wide range of medical specialties, from General Medicine & Diabetology to Dermatology, ENT, and Gynecology. We believe in a patient-centric approach where your health and comfort are our absolute priorities.
                  </p>
                </div>
                
                <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#c2c6d4]/40 pt-8">
                  <div>
                    <h4 className="text-4xl font-bold text-[#0d9488] mb-1 font-sans">10+</h4>
                    <p className="text-xs font-semibold text-[#727784] uppercase tracking-wider">Verified Specialists</p>
                  </div>
                  <div>
                    <h4 className="text-4xl font-bold text-[#0d9488] mb-1 font-sans">100%</h4>
                    <p className="text-xs font-semibold text-[#727784] uppercase tracking-wider">Commitment to Care</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  );
}

