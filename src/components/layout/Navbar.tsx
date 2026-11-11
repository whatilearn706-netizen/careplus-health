import React, { useState } from 'react';
import { 
  HeartPulse, 
  Calendar, 
  Building2, 
  HelpCircle, 
  PhoneCall, 
  MapPin, 
  Menu, 
  X,
  ShieldCheck
} from 'lucide-react';
import { useAppointment } from '../../context/AppointmentContext';

export const Navbar: React.FC = () => {
  const { appointments, openAppointmentsList, openHospitalDirectory, openSymptomChecker } = useAppointment();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('New York / Metro');

  const activeAppointmentsCount = appointments.filter(a => a.status === 'Confirmed').length;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Emergency & Announcement Top Bar */}
      <div className="bg-gradient-to-r from-brand-700 via-brand-600 to-brand-800 text-white text-xs px-4 py-1.5 font-medium">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="font-semibold tracking-wide">24x7 Medical Emergency Hotline:</span>
            <a href="tel:18005550199" className="underline hover:text-brand-100 flex items-center gap-1">
              <PhoneCall className="w-3 h-3 inline" /> 1-800-555-0199
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4 text-brand-100">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> 100% Verified Doctors & Hospital Schedules
            </span>
            <span>•</span>
            <span>Instant OPD Slot Allotment</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & City Selector */}
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
                <HeartPulse className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-brand-600 transition-colors">
                  CarePlus<span className="text-brand-500 font-black">+</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 -mt-1">
                  Health & Doctor Network
                </span>
              </div>
            </a>

            {/* City Selector */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100/80 border border-slate-200 text-xs font-medium text-slate-700">
              <MapPin className="w-3.5 h-3.5 text-brand-500" />
              <span>City:</span>
              <select 
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-transparent font-semibold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="New York / Metro">New York / Metro</option>
                <option value="Chicago">Chicago</option>
                <option value="San Francisco">San Francisco</option>
                <option value="London">London</option>
                <option value="Mumbai">Mumbai</option>
              </select>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button 
              onClick={openHospitalDirectory}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-brand-600 hover:bg-brand-50 transition-colors flex items-center gap-1.5"
            >
              <Building2 className="w-4 h-4 text-brand-500" />
              <span>Hospitals & Clinics</span>
            </button>

            <button 
              onClick={openSymptomChecker}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-brand-600 hover:bg-brand-50 transition-colors flex items-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4 text-amber-500" />
              <span>Symptom Guide</span>
            </button>

            <button 
              onClick={openAppointmentsList}
              className="relative px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-brand-600 hover:bg-brand-50 transition-colors flex items-center gap-2 border border-slate-200"
            >
              <Calendar className="w-4 h-4 text-brand-600" />
              <span>My Appointments</span>
              {activeAppointmentsCount > 0 && (
                <span className="bg-brand-600 text-white text-[11px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                  {activeAppointmentsCount}
                </span>
              )}
            </button>

            <a 
              href="tel:18005550199"
              className="ml-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition-colors flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-red-600" />
              <span>Emergency 24x7</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button 
              onClick={openAppointmentsList}
              className="relative p-2 rounded-lg text-slate-700 border border-slate-200 hover:bg-slate-100"
              title="My Appointments"
            >
              <Calendar className="w-5 h-5 text-brand-600" />
              {activeAppointmentsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-[10px] font-bold px-1.5 rounded-full">
                  {activeAppointmentsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-3 border-t border-slate-200 space-y-1">
            <button 
              onClick={() => { openHospitalDirectory(); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-2"
            >
              <Building2 className="w-4 h-4 text-brand-500" />
              Hospitals & Clinics
            </button>
            <button 
              onClick={() => { openSymptomChecker(); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-2"
            >
              <HelpCircle className="w-4 h-4 text-amber-500" />
              Symptom Guide (Find by problem)
            </button>
            <button 
              onClick={() => { openAppointmentsList(); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-600" />
                My Booked Appointments
              </span>
              {activeAppointmentsCount > 0 && (
                <span className="bg-brand-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {activeAppointmentsCount}
                </span>
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
