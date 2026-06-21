import React, { useState } from 'react';
import { Stethoscope, User, Mail, Lock, Phone, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

interface SignUpScreenProps {
  onNavigate: (page: 'home' | 'dashboard' | 'login' | 'signup' | 'notfound') => void;
  onSignUpSuccess: () => void;
}

export default function SignUpScreen({ onNavigate, onSignUpSuccess }: SignUpScreenProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;

    setSuccess(true);
    setTimeout(() => {
      onSignUpSuccess();
    }, 1500);
  };

  const handleSocialSignUp = (platform: 'Google' | 'Facebook') => {
    setSuccess(true);
    setTimeout(() => {
      onSignUpSuccess();
    }, 1500);
  };

  return (
    <div id="signup-page" className="min-h-screen bg-[#f0fdfa]/30 flex items-center justify-center font-sans">
      <div className="w-full max-w-5xl h-full lg:min-h-[650px] bg-white rounded-3xl shadow-xl border border-[#c2c6d4]/30 overflow-hidden flex flex-col md:flex-row relative m-4 md:m-6">
        
        {/* Left Side Details */}
        <div className="hidden md:flex md:w-1/2 bg-[#0d9488] text-white p-12 flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div 
              className="w-full h-full bg-cover bg-center bg-no-repeat absolute inset-0 opacity-40 filter mix-blend-overlay brightness-[0.7]" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB91snKU2N5POuy5kXZvoIK7ebTjPO25xHgVnw2ykdb2Mq-tsETaIX_LQHZ9lsEeuHP78cfwVQNpx3GdhMd9swuxeH7_m4d7NYFSfCiJYdo5Dy_742tZn-KzcEg_5FAgyCEZNzJmkpU6o1T79KdxdiLo43kypWngi641se3Q0EPM-5FdZ3hxaPCnyzLDQyFlUaWvPbLAyakCjqkF_km5c5_YcS_TBxCRHrdlECITTugWpJwFaHrqB_671Lqw4yZUvZ36hsZ6t0rN4QS')" }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d9488] to-[#0d9488]/60"></div>
          </div>

          <div className="relative z-10 flex flex-col h-full justify-between">
            <button onClick={() => onNavigate('home')} className="flex items-center gap-3 w-fit text-white hover:opacity-90">
              <div className="flex items-center justify-center p-2 bg-white text-[#0d9488] rounded-lg">
                <div className="flex items-center justify-center p-0.5 bg-white text-[#0d9488]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-[#0d9488] animate-pulse">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m-8-8h16M12 8c4-4 8 0 0 10-8-10-4-14 0-10z" />
                  </svg>
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight">Carepoint</span>
            </button>

            <div className="max-w-md">
              <span className="text-xs font-bold tracking-widest text-[#99f6e4] uppercase bg-white/15 px-3 py-1 rounded-full mb-4 inline-block">Partner Network</span>
              <h2 className="text-3xl font-extrabold tracking-tight leading-tight leading-snug mb-4">
                Join the Carepoint Operations Team
              </h2>
              <p className="text-sm text-[#99f6e4] leading-relaxed">
                Connect with our state-of-the-art clinic management system to easily dispatch patient schedules and coordinate on-site specialists.
              </p>
            </div>

            <div className="text-xs text-[#ccfbf1]">
              <p>© 2024 Carepoint Registered Network • Nandakumar Bengal</p>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          
          {/* Header Mobile Logo */}
          <div className="flex items-center justify-between mb-8 md:hidden">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-[#0d9488] text-white rounded-lg">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-white animate-pulse">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m-8-8h16M12 8c4-4 8 0 0 10-8-10-4-14 0-10z" />
                </svg>
              </div>
              <span className="text-lg font-bold text-[#0d9488]">Carepoint</span>
            </div>
            <button onClick={() => onNavigate('home')} className="text-xs font-bold text-[#0d9488] flex items-center gap-1 hover:underline cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
          </div>

          {success ? (
            <div className="text-center py-12 px-4 space-y-4">
              <div className="w-16 h-16 bg-[#ccfbf1] text-[#0d9488] rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-[#0b1c30]">Registration Requested</h2>
              <p className="text-sm text-[#424752] max-w-sm mx-auto">
                Your partnership credentials have been received. We are routing you straight to the admin workspace sandbox!
              </p>
              <div className="pt-4">
                <span className="inline-block w-6 h-6 border-2 border-[#0d9488] border-t-transparent rounded-full animate-spin"></span>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <button 
                  onClick={() => onNavigate('home')} 
                  className="hidden md:flex items-center gap-1.5 text-xs font-bold text-[#0d9488] hover:text-[#0f766e] transition-colors mb-4 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Return Home
                </button>
                <div id="signup-header-text">
                  <h1 className="text-2xl md:text-3xl font-extrabold text-[#0b1c30] tracking-tight">Create Associate Account</h1>
                  <p className="text-sm text-[#727784] mt-1">Register as a diagnostic or clinical scheduling assistant.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider" htmlFor="name-input">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-[#727784] w-5 h-5" />
                    <input
                      id="name-input"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Krish Banerjee"
                      className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#0d9488] focus:ring-1 focus:ring-[#0d9488] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none transition-all placeholder-[#727784]/60 text-[#0b1c30]"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider" htmlFor="email-input">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#727784] w-5 h-5" />
                    <input
                      id="email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="krish@carepoint.com"
                      className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#0d9488] focus:ring-1 focus:ring-[#0d9488] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none transition-all placeholder-[#727784]/60 text-[#0b1c30]"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider" htmlFor="phone-input">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-[#727784] w-5 h-5" />
                    <input
                      id="phone-input"
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="906404xxxx"
                      className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#0d9488] focus:ring-1 focus:ring-[#0d9488] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none transition-all placeholder-[#727784]/60 text-[#0b1c30]"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-[#0b1c30] uppercase tracking-wider" htmlFor="password-input">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#727784] w-5 h-5" />
                    <input
                      id="password-input"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#0d9488] focus:ring-1 focus:ring-[#0d9488] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none transition-all text-[#0b1c30]"
                    />
                  </div>
                </div>

                {/* Agreement */}
                <div className="flex items-center gap-2 py-1">
                  <input
                    id="agree-checkbox"
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="rounded border-[#c2c6d4] text-[#0d9488] focus:ring-[#0d9488] w-4 h-4 cursor-pointer"
                  />
                  <label htmlFor="agree-checkbox" className="text-xs text-[#727784] cursor-pointer">
                    I agree to follow the Carepoint Data Protection Policy.
                  </label>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={!agreed}
                  className="w-full bg-[#0d9488] hover:bg-[#0f766e] text-white py-2.5 px-4 rounded-xl text-sm font-bold shadow-sm active:scale-98 disabled:opacity-50 transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer"
                >
                  Create Account <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Social Sign Up Divider */}
              <div className="relative flex py-4 items-center">
                <div className="flex-grow border-t border-[#c2c6d4]/40"></div>
                <span className="flex-shrink mx-4 text-[10px] text-[#727784] font-bold tracking-wider uppercase">or sign up with</span>
                <div className="flex-grow border-t border-[#c2c6d4]/40"></div>
              </div>

              {/* Social Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleSocialSignUp('Google')}
                  className="flex items-center justify-center gap-2.5 px-4 py-2.5 border border-[#c2c6d4]/60 hover:bg-teal-50/10 hover:border-[#0d9488]/30 rounded-xl text-xs font-bold text-[#0b1c30] cursor-pointer transition-all active:scale-98"
                >
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      fill="#EA4335"
                    />
                  </svg>
                  Google
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialSignUp('Facebook')}
                  className="flex items-center justify-center gap-2.5 px-4 py-2.5 border border-[#c2c6d4]/60 hover:bg-teal-50/10 hover:border-[#0d9488]/30 rounded-xl text-xs font-bold text-[#0b1c30] cursor-pointer transition-all active:scale-98"
                >
                  <svg className="w-4 h-4 flex-shrink-0 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </button>
              </div>

              {/* Login Link */}
              <p className="text-center text-xs text-[#727784] mt-6">
                Already have scheduling credentials?{' '}
                <button onClick={() => onNavigate('login')} className="text-[#0d9488] font-bold hover:underline cursor-pointer">
                  Sign In
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
