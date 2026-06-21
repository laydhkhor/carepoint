import React, { useState } from 'react';
import { 
  Heart, 
  Search, 
  ArrowRight, 
  Stethoscope, 
  CheckCircle2, 
  Calendar, 
  Users, 
  Clock, 
  ShieldCheck, 
  Phone, 
  MapPin, 
  Menu, 
  X, 
  LayoutDashboard, 
  LogOut, 
  Bell, 
  Plus, 
  Check, 
  Play, 
  UserPlus, 
  TrendingUp, 
  AlertTriangle, 
  Activity, 
  ClipboardList, 
  Settings, 
  HelpCircle,
  Video,
  Hospital,
  AlertCircle
} from 'lucide-react';
import { Doctor, Appointment } from '../types';
import { ON_DUTY_DOCTORS, INITIAL_APPOINTMENTS } from '../mockData';

interface DashboardScreenProps {
  onNavigate: (page: 'home' | 'dashboard' | 'login' | 'signup' | 'notfound') => void;
}

export default function DashboardScreen({ onNavigate }: DashboardScreenProps) {
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [doctors, setDoctors] = useState<Doctor[]>(ON_DUTY_DOCTORS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  
  // New Appointment Form state
  const [newPatient, setNewPatient] = useState('');
  const [newDoctor, setNewDoctor] = useState(ON_DUTY_DOCTORS[0].name);
  const [newTime, setNewTime] = useState('02:30 PM');
  const [newSpecialty, setNewSpecialty] = useState('General Medicine');
  const [showAddForm, setShowAddForm] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Emergency Alert Mode
  const [emergencyActive, setEmergencyActive] = useState(false);

  // Active Menu item simulation
  const [activeMenu, setActiveMenu] = useState('dashboard');

  // Trigger temporary notification
  const triggerNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Add new appointment
  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.trim()) return;

    const initials = newPatient
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const newAppt: Appointment = {
      id: String(appointments.length + 1),
      patientName: newPatient,
      patientInitials: initials || 'PT',
      doctorName: newDoctor,
      time: newTime,
      status: 'Pending',
      specialty: newSpecialty
    };

    setAppointments([newAppt, ...appointments]);
    setNewPatient('');
    setShowAddForm(false);
    triggerNotification(`Successfully scheduled ${newPatient} with ${newDoctor}!`);
  };

  // Simulate instant emergency case arrival
  const handleSimulateEmergency = () => {
    const emergencyPatients = ['Subhas Dutta', 'Anjali Sahu', 'Joydev Samanta', 'Keya Maity'];
    const randomPatient = emergencyPatients[Math.floor(Math.random() * emergencyPatients.length)];
    const randomDoc = doctors[Math.floor(Math.random() * doctors.length)];

    const initials = randomPatient
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();

    const emergencyAppt: Appointment = {
      id: String(appointments.length + 1),
      patientName: `[URGENT] ${randomPatient}`,
      patientInitials: initials || 'ER',
      doctorName: randomDoc.name,
      time: 'IMMEDIATE',
      status: 'Waiting',
      specialty: 'Trauma & Emergency'
    };

    setAppointments([emergencyAppt, ...appointments]);
    setEmergencyActive(true);
    triggerNotification(`🚨 URGENT: Emergency patient ${randomPatient} registered! Dispatch coordinates routed immediately.`);
  };

  // Change Doctor Roster Status
  const toggleDoctorStatus = (docId: string) => {
    setDoctors(prevDocs => 
      prevDocs.map(doc => {
        if (doc.id === docId) {
          const nextStatus = doc.status === 'available' ? 'on_break' : 'available';
          triggerNotification(`${doc.name} status updated to ${nextStatus === 'available' ? 'Available' : 'On Break'}`);
          return { ...doc, status: nextStatus };
        }
        return doc;
      })
    );
  };

  // Change Appointment Status
  const updateAppointmentStatus = (id: string, newStatus: 'Completed' | 'In Progress' | 'Pending' | 'Waiting') => {
    setAppointments(prev => 
      prev.map(app => {
        if (app.id === id) {
          triggerNotification(`Appointment ${app.id} marked as ${newStatus}`);
          return { ...app, status: newStatus };
        }
        return app;
      })
    );
  };

  // Filtered Appointments
  const filteredAppointments = appointments.filter(app => {
    const matchesSearch = app.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          app.doctorName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'All' || app.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Calculate dynamic stats
  const totalAppointmentsCount = appointments.length * 11; // simulate total
  const pendingCount = appointments.filter(a => a.status === 'Pending').length;
  const inProgressCount = appointments.filter(a => a.status === 'In Progress').length;
  const activeDoctorsCount = doctors.filter(d => d.status === 'available').length;

  return (
    <div id="dashboard-layout" className="min-h-screen bg-[#f3f4f6] flex flex-col md:flex-row font-sans text-[#0b1c30]">
      
      {/* LEFT NAVIGATION COLUMN (SIDEBAR) */}
      <aside className="w-full md:w-64 bg-[#0d9488] text-white flex flex-col justify-between p-6 flex-shrink-0 md:sticky md:top-0 md:h-screen z-20">
        
        <div className="space-y-8">
          {/* Logo Brand Header */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center p-2 bg-white text-[#0d9488] rounded-lg">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6 text-[#0d9488]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m-8-8h16M12 8c4-4 8 0 0 10-8-10-4-14 0-10z" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight block">Carepoint</span>
              <span className="text-[10px] text-[#99f6e4] uppercase tracking-widest font-bold">Admin Portal</span>
            </div>
          </div>

          {/* Active Profile Info */}
          <div className="flex items-center gap-3 py-3 px-3 bg-white/10 rounded-xl border border-white/10">
            <img 
              className="w-10 h-10 rounded-full object-cover border border-white/20" 
              alt="Anjali Sharma" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbCHR5VV-TWzIIhIGGAwqQS8Jp9Rd4ViMs0LietFT8l6lTfF3KaxBFibLEMQHJiFR1Q367EdRvnKAPyjnaUhbW6GaAtNrsRDAi8O-d-Xosnxc4mkFnfdka7TN1BlhGz3q9fu_LPU4r-w2o761GiwJED5GHu0zjO9-yp-NcSIm64IPFjg50PpIfFq_t9j_qbeS6wnZEt7YHSzA4oWIDrRZWXYXD1cUsw_XmTY5C0xnz4w9JQXDGDdk_cfNW36IPyDHsZNfu5TTO-fEF" 
            />
            <div>
              <p className="font-bold text-xs">Anjali Sharma</p>
              <p className="text-[10px] text-[#ccfbf1]">Senior Receptionist</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveMenu('dashboard')} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors text-left cursor-pointer ${activeMenu === 'dashboard' ? 'bg-white/15 text-white' : 'text-[#ccfbf1] hover:bg-white/5 hover:text-white'}`}
            >
              <LayoutDashboard className="w-4 h-4" /> Operations Control
            </button>
            <button 
              onClick={() => { setActiveMenu('appointments'); triggerNotification('Navigated to schedules module'); }} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors text-left cursor-pointer ${activeMenu === 'appointments' ? 'bg-white/15 text-white' : 'text-[#ccfbf1] hover:bg-white/5 hover:text-white'}`}
            >
              <Calendar className="w-4 h-4" /> Appointments ({appointments.length})
            </button>
            <button 
              onClick={() => { setActiveMenu('doctors'); triggerNotification('Navigated to specialists listing'); }} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors text-left cursor-pointer ${activeMenu === 'doctors' ? 'bg-white/15 text-white' : 'text-[#ccfbf1] hover:bg-white/5 hover:text-white'}`}
            >
              <Stethoscope className="w-4 h-4" /> Specialists ({doctors.length})
            </button>
            <button 
              onClick={() => { setActiveMenu('patients'); triggerNotification('Navigated to patient registers'); }} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors text-left cursor-pointer ${activeMenu === 'patients' ? 'bg-white/15 text-white' : 'text-[#ccfbf1] hover:bg-white/5 hover:text-white'}`}
            >
              <Users className="w-4 h-4" /> Patient Records
            </button>
            <button 
              onClick={() => { setActiveMenu('billing'); triggerNotification('Navigated to receipt system'); }} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors text-left cursor-pointer ${activeMenu === 'billing' ? 'bg-white/15 text-white' : 'text-[#ccfbf1] hover:bg-white/5 hover:text-white'}`}
            >
              <ClipboardList className="w-4 h-4" /> Billing / Receipts
            </button>
            <button 
              onClick={() => { setActiveMenu('settings'); triggerNotification('Navigated to gateway configuration'); }} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors text-left cursor-pointer ${activeMenu === 'settings' ? 'bg-white/15 text-white' : 'text-[#ccfbf1] hover:bg-white/5 hover:text-white'}`}
            >
              <Settings className="w-4 h-4" /> Panel Settings
            </button>
          </nav>
        </div>

        {/* Sidebar Footer - Log Out link */}
        <div className="pt-6 border-t border-white/10 mt-8">
          <button 
            onClick={() => onNavigate('home')} 
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold hover:bg-white/10 transition-colors text-left cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-[#ccfbf1]" /> Exit Admin Session
          </button>
        </div>
      </aside>

      {/* RIGHT MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
        
        {/* TOP STATUS AND ACTION HEADER */}
        <div className="bg-white rounded-2xl p-6 shadow-xs border border-[#c2c6d4]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-[#0a1a2e]">Hello, Anjali</h1>
              <span className="flex items-center gap-1.5 px-2.5 py-1 bg-green-100 text-[#006e1c] rounded-full text-[10px] font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse" /> Live Status: Online
              </span>
            </div>
            <p className="text-xs text-[#727784] font-medium">Nandakumar Purba Medinipur Carepoint Registry Dashboard • Real-time Operations</p>
          </div>

          {/* Quick Real-Time Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button 
              onClick={() => setEmergencyActive(!emergencyActive)}
              className={`flex-1 md:flex-initial text-xs font-bold px-4 py-2.5 rounded-xl border flex items-center justify-center gap-2 transition-all ${emergencyActive ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              <AlertTriangle className={`w-4 h-4 ${emergencyActive ? 'text-orange-600 animate-bounce' : 'text-gray-400'}`} /> 
              {emergencyActive ? 'Emergency Active' : 'Test Route Alert'}
            </button>

            <button 
              onClick={() => onNavigate('home')}
              className="flex-shrink-0 bg-gray-100 hover:bg-gray-200 text-[#0b1c30] p-2.5 rounded-xl transition-colors"
              title="Go back to public landing page"
            >
              <Hospital className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* EMERGENCY WARNING BANNER */}
        {emergencyActive && (
          <div className="bg-[#fff1f1] border-l-4 border-red-600 text-[#bd2222] p-4 rounded-xl flex items-start gap-3.5 shadow-sm animate-shake">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600 animate-pulse" />
            <div className="flex-grow space-y-1">
              <p className="text-sm font-bold">EMERGENCY PROTOCOL BROADCAST DRAFT ACTIVE</p>
              <p className="text-xs text-red-700">Polyclinic alert trigger has been engaged. Dispatch teams, reception logs, and lab services have been flagged with immediate warning level.</p>
            </div>
            <button onClick={() => setEmergencyActive(false)} className="text-xs font-bold underline text-red-600 hover:text-red-800">Dismiss</button>
          </div>
        )}

        {/* LIVE NOTIFICATION TOAST */}
        {notification && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#0a1a2e] text-white py-3.5 px-5 rounded-xl shadow-lg flex items-center gap-3 border border-white/10 animate-fade-in-up">
            <Bell className="w-4 h-4 text-yellow-400 animate-swing" />
            <span className="text-xs font-bold">{notification}</span>
          </div>
        )}

        {/* TOP METRICS GRID (BENTO BOX) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Total Patients */}
          <div className="bg-white p-5 rounded-2xl border border-[#c2c6d4]/30 shadow-xs flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#727784]">Weekly Patients</span>
              <p className="text-2xl font-bold font-sans tracking-tight">{totalAppointmentsCount}</p>
              <span className="text-[10px] text-green-600 font-bold flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-green-500" /> +14.2% vs last month
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#f0fdfa] text-[#0d9488] flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>

          {/* Card 2: Queued Patients */}
          <div className="bg-white p-5 rounded-2xl border border-[#c2c6d4]/30 shadow-xs flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#727784]">Today's Appointments</span>
              <p className="text-2xl font-bold font-sans tracking-tight">{appointments.length}</p>
              <span className="text-[10px] text-[#0d9488] font-bold">
                Logged in real-time database
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6" />
            </div>
          </div>

          {/* Card 3: Doctors On Duty */}
          <div className="bg-white p-5 rounded-2xl border border-[#c2c6d4]/30 shadow-xs flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#727784]">On Duty Specialists</span>
              <p className="text-2xl font-bold font-sans tracking-tight">{activeDoctorsCount} <span className="text-sm font-normal text-gray-400">/ {doctors.length}</span></p>
              <span className="text-[10px] text-green-600 font-bold">
                ● Roster active today
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-800 flex items-center justify-center">
              <Stethoscope className="w-6 h-6" />
            </div>
          </div>

          {/* Card 4: Action Status */}
          <div className="bg-white p-5 rounded-2xl border border-[#c2c6d4]/30 shadow-xs flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#727784]">Pending Registrations</span>
              <p className="text-2xl font-bold font-sans tracking-tight">{pendingCount}</p>
              <span className="text-[10px] text-yellow-600 font-bold">
                ⚠️ Requires immediate confirmation
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-yellow-105 text-amber-70 animate-pulse flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* MAIN OPERATIONS WORKSPACE PANELS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT 2-COLS AREA: ACTIVE PATIENT OPERATIONS LIST & QUICK BOOK FORM */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Active Appointments Panel */}
            <div className="bg-white rounded-2xl shadow-xs border border-[#c2c6d4]/30">
              <div className="px-6 py-5 border-b border-[#c2c6d4]/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="font-bold text-[#0a1a2e] text-lg tracking-tight">Active Operation Queue</h3>
                  <p className="text-xs text-[#727784]">Click rows to change consultation statuses in real-time.</p>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  {/* Status Quick Filter */}
                  <div className="flex rounded-lg overflow-hidden bg-gray-100 p-1 text-xs">
                    {['All', 'Pending', 'In Progress', 'Completed'].map((st) => (
                      <button
                        key={st}
                        onClick={() => { setFilterStatus(st); triggerNotification(`Filtered appointments by ${st}`); }}
                        className={`px-2.5 py-1.5 rounded-md font-bold transition-all cursor-pointer ${filterStatus === st ? 'bg-white text-[#0d9488] shadow-xs' : 'text-gray-500 hover:text-[#0b1c30]'}`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Patient List Search */}
              <div className="p-4 bg-gray-50/50 border-b border-[#c2c6d4]/20 flex items-center gap-3">
                <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <input 
                  type="text"
                  placeholder="Search current queue by name, doctor, or department..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none focus:outline-none focus:ring-0 text-xs w-full text-[#0b1c30] placeholder-gray-400"
                />
              </div>

              {/* Main List Rendering */}
              <div className="divide-y divide-[#c2c6d4]/30">
                {filteredAppointments.length === 0 ? (
                  <div className="p-10 text-center">
                    <Users className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm text-gray-400 font-semibold">No patient records foundmatching filter.</p>
                  </div>
                ) : (
                  filteredAppointments.map((app) => (
                    <div key={app.id} className="p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-gray-50/50 transition-colors">
                      <div className="flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-[#f0fdfa] text-[#0d9488] border border-[#ccfbf1] flex items-center justify-center font-bold text-xs uppercase shadow-xs">
                          {app.patientInitials}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-[#0a1a2e]">{app.patientName}</h4>
                            {app.specialty && (
                              <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium italic">
                                {app.specialty}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                            <span className="font-semibold text-[#0d9488] hover:underline cursor-pointer">{app.doctorName}</span> 
                            • <Clock className="w-3.5 h-3.5 text-[#0d9488] inline-block" /> {app.time}
                          </p>
                        </div>
                      </div>

                      {/* Status and Action Buttons */}
                      <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                          app.status === 'Completed' ? 'bg-[#d1e7dd] text-[#0f5132]' :
                          app.status === 'In Progress' ? 'bg-[#fff3cd] text-[#664d03]' :
                          app.status === 'Waiting' ? 'bg-orange-100 text-orange-700' :
                          'bg-[#f0fdfa] text-[#0d9488]'
                        }`}>
                          {app.status}
                        </span>

                        {/* Interactive Status Mutation Actions */}
                        <div className="flex gap-1">
                          {app.status === 'Pending' && (
                            <button 
                              onClick={() => updateAppointmentStatus(app.id, 'In Progress')}
                              className="p-1.5 bg-[#f0fdfa] hover:bg-[#ccfbf1] text-[#0d9488] rounded-lg transition-colors cursor-pointer"
                              title="Start Consultation"
                            >
                              <Play className="w-4 h-4" />
                            </button>
                          )}
                          {app.status === 'In Progress' && (
                            <button 
                              onClick={() => updateAppointmentStatus(app.id, 'Completed')}
                              className="p-1.5 bg-[#e2f0d9] hover:bg-green-100 text-[#385723] rounded-lg transition-colors"
                              title="Mark Completed"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          )}
                          {app.status === 'Completed' && (
                            <span className="text-[11px] font-semibold text-[#006e1c] flex items-center gap-1 pr-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-green-605" /> Checked out
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* QUICK REGISTER APPOINTMENT MODAL / FORM */}
            <div className="bg-white rounded-2xl shadow-xs border border-[#c2c6d4]/30 p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="font-bold text-[#0a1a2e] text-base tracking-tight font-sans">Post New On-site Appointment</h3>
                  <p className="text-xs text-[#727784]">Direct scheduling for walking patients.</p>
                </div>
                <button 
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="text-xs font-bold text-[#0d9488] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  {showAddForm ? 'Minimize panel' : 'Open Registration Panel'}
                </button>
              </div>

              {showAddForm && (
                <form onSubmit={handleAddAppointment} className="space-y-4 pt-2 border-t border-gray-150 animate-fade-in font-sans">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Patient Name */}
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-gray-700">Patient Full Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Ramesh Chandra Mondal" 
                        value={newPatient}
                        onChange={(e) => setNewPatient(e.target.value)}
                        className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#0d9488] rounded-xl px-4 py-2.5 text-xs text-[#0b1c30]"
                      />
                    </div>

                    {/* Choose Doctor */}
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-gray-700">Select Doctor On Duty</label>
                      <select 
                        value={newDoctor}
                        onChange={(e) => setNewDoctor(e.target.value)}
                        className="w-full bg-[#f8f9ff] border border-[#c2c6d4] focus:border-[#0d9488] focus:ring-1 focus:ring-[#0d9488] rounded-xl px-4 py-2.5 text-xs text-[#0b1c30]"
                      >
                        {doctors.map(d => (
                          <option key={d.id} value={d.name}>{d.name} ({d.specialty})</option>
                        ))}
                      </select>
                    </div>

                    {/* Time Slot input */}
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-gray-700">Time Slot</label>
                      <input 
                        type="text" 
                        required
                        value={newTime}
                        onChange={(e) => setNewTime(e.target.value)}
                        className="w-full bg-[#f8f9ff] border border-[#c2c6d4] rounded-xl px-4 py-2.5 text-xs text-[#0b1c30]"
                      />
                    </div>

                    {/* Specialty Category */}
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-gray-700">Specialty Category</label>
                      <input 
                        type="text" 
                        required
                        value={newSpecialty}
                        onChange={(e) => setNewSpecialty(e.target.value)}
                        className="w-full bg-[#f8f9ff] border border-[#c2c6d4] rounded-xl px-4 py-2.5 text-xs text-[#0b1c30]"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button 
                      type="button" 
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-xl text-xs font-bold hover:bg-gray-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="px-5 py-2 bg-[#0d9488] text-white rounded-xl text-xs font-bold hover:bg-[#0f766e] transition-all cursor-pointer"
                    >
                      Add to Active Queue
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN PANELS: LIVE SPECIALISTS ROSTER & QUICK ACTIONS */}
          <div className="space-y-6">
            
            {/* Live Specialists Roster */}
            <div className="bg-white rounded-2xl shadow-xs border border-[#c2c6d4]/30 p-6">
              <div className="mb-4">
                <h3 className="font-bold text-[#0a1a2e] text-base tracking-tight font-sans">Active Specialists Roster</h3>
                <p className="text-xs text-[#727784]">Real-time availability of consultants.</p>
              </div>

              <div className="space-y-4">
                {doctors.map((doc) => (
                  <div key={doc.id} className="flex justify-between items-center bg-[#f8f9ff] p-3.5 rounded-xl border border-gray-150">
                    <div className="flex items-center gap-3">
                      {doc.avatar ? (
                        <img 
                          src={doc.avatar} 
                          alt={doc.name} 
                          className="w-10 h-10 rounded-full object-cover border border-[#c2c6d4]" 
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#ccfbf1] text-[#0d9488] flex items-center justify-center font-bold text-xs uppercase border border-[#c2c6d4]">
                          {doc.name.split(' ').slice(-1)[0].substring(0, 2)}
                        </div>
                      )}

                      <div>
                        <h4 className="font-bold text-xs text-[#0b1c30]">{doc.name}</h4>
                        <p className="text-[10px] text-gray-500 font-medium">{doc.specialty}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span className={`inline-block w-2.5 h-2.5 rounded-full ${doc.status === 'available' ? 'bg-[#006e1c]' : 'bg-amber-500 animate-pulse'}`} />
                      
                      <button 
                        onClick={() => toggleDoctorStatus(doc.id)}
                        className={`text-[9px] font-bold px-2 py-1 rounded-md transition-all cursor-pointer ${
                          doc.status === 'available' ? 'bg-orange-50 text-orange-700 hover:bg-orange-100' : 'bg-green-50 text-green-700 hover:bg-green-100'
                        }`}
                      >
                        {doc.status === 'available' ? 'Go to Break' : 'On-Duty'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="bg-[#0d9488] text-white rounded-2xl p-6 shadow-xs relative overflow-hidden">
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

              <h3 className="font-bold text-white text-base mb-2 tracking-tight font-sans">Polyclinic Operations</h3>
              <p className="text-xs text-[#ccfbf1] mb-6 leading-relaxed">Simulate automated actions within this offline operations sandbox environment.</p>

              <div className="space-y-3">
                <button 
                  onClick={handleSimulateEmergency}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold p-3 rounded-xl text-xs shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4 text-white animate-bounce" /> Simulate Emergency Patient Arrival
                </button>
                
                <button 
                  onClick={() => triggerNotification('📝 Action: Prescription script template copied to system clipboard.')}
                  className="w-full bg-white/10 hover:bg-white/15 text-[#eaf1ff] font-bold p-3 rounded-xl text-xs transition-colors text-left flex items-center gap-2 cursor-pointer"
                >
                  <ClipboardList className="w-4 h-4 text-[#99f6e4]" /> Copy Prescription Template
                </button>

                <button 
                  onClick={() => triggerNotification('🔬 Labs: Diagnostics server queried. 14 completed lab cases routed to doctors.')}
                  className="w-full bg-white/10 hover:bg-white/15 text-[#eaf1ff] font-bold p-3 rounded-xl text-xs transition-colors text-left flex items-center gap-2 cursor-pointer"
                >
                  <Activity className="w-4 h-4 text-[#99f6e4]" /> Query Laboratory Status
                </button>

                <button 
                  onClick={() => triggerNotification('📢 System: Broadcaster queued announcement "Doctor Das on-site slot delayed 10 mins" to public display.')}
                  className="w-full bg-white/10 hover:bg-white/15 text-[#eaf1ff] font-bold p-3 rounded-xl text-xs transition-colors text-left flex items-center gap-2 cursor-pointer"
                >
                  <Bell className="w-4 h-4 text-[#99f6e4]" /> Broadcast Public Notice
                </button>
              </div>
            </div>

          </div>

        </div>

      </main>

    </div>
  );
}
