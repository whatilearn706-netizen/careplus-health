import React from 'react';
import { HeartPulse, PhoneCall, ShieldCheck, Clock, MapPin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center text-white">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                CarePlus<span className="text-brand-400">+</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Trusted healthcare discovery platform connecting patients to top-rated specialists, verified OPD timings, live hospital affiliations, and transparent slot allotments.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>HIPAA & NABH Compliant Partner Network</span>
            </div>
          </div>

          {/* Emergency & Helpline */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase mb-3">
              Emergency & Support
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-red-400" />
                <span className="text-white font-medium">Ambulance & Trauma:</span> 911 / 102
              </li>
              <li className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-brand-400" />
                <span className="text-white font-medium">CarePlus Toll-Free:</span> 1-800-555-0199
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>support@careplus.health</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>OPD Desk Open: 7:00 AM - 9:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Affiliated Hospitals */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase mb-3">
              Affiliated Hospital Hubs
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="hover:text-white transition-colors flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-brand-400" /> Metro City Super Speciality
              </li>
              <li className="hover:text-white transition-colors flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-brand-400" /> Apex Care Multi-Speciality
              </li>
              <li className="hover:text-white transition-colors flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-brand-400" /> St. Jude Memorial Centre
              </li>
              <li className="hover:text-white transition-colors flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-brand-400" /> Greenfield Children’s Hospital
              </li>
              <li className="hover:text-white transition-colors flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-brand-400" /> Beacon Prime Outpatient
              </li>
            </ul>
          </div>

          {/* Medical Transparency Note */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wide uppercase mb-3">
              Verified Allotments
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every token allotment issued by CarePlus+ is recognized directly at the respective hospital OPD reception desk. Consultation fees are collected with full receipt and breakdown.
            </p>
            <div className="mt-3 p-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-[11px] text-slate-300">
              <span className="font-semibold text-amber-300">Important Note:</span> In acute life-threatening situations (cardiac arrest, severe trauma), proceed immediately to nearest emergency room.
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} CarePlus+ Health Network. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-300 transition-colors">Doctor Code of Conduct</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Patient Rights</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
