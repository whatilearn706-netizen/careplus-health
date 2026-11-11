import React from 'react';
import { 
  Search, 
  MapPin, 
  Stethoscope, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  HelpCircle,
  X,
  LocateFixed,
  Loader2
} from 'lucide-react';
import { useDoctorFilter } from '../../context/DoctorFilterContext';
import { HOSPITALS } from '../../data/hospitals';
import { useAppointment } from '../../context/AppointmentContext';

const POPULAR_SYMPTOMS = [
  { label: 'Chest Heaviness & BP', symptom: 'Chest Pain' },
  { label: 'Viral Fever & Cough', symptom: 'Fever' },
  { label: 'Severe Acne & Hair Fall', symptom: 'Skin Rash' },
  { label: 'Knee & Joint Pain', symptom: 'Joint Pain' },
  { label: 'Diabetes & High Sugar', symptom: 'High BP check' },
  { label: 'Migraine & Headache', symptom: 'Migraine' },
  { label: 'Child Health & Vaccines', symptom: 'Child Fever' },
  { label: 'PCOD / Period Cramps', symptom: 'Irregular Periods' },
  { label: 'Stomach Acidity / Gas', symptom: 'Acid Reflux / GERD' },
];

export const HeroSearch: React.FC = () => {
  const { 
    searchQuery, 
    setSearchQuery, 
    selectedHospitalId, 
    setSelectedHospitalId,
    activeSymptom,
    setActiveSymptom,
    resetFilters,
    detectUserLocation,
    isLocating,
    selectedCity
  } = useDoctorFilter();

  const { openSymptomChecker } = useAppointment();

  const handleSymptomClick = (symptom: string) => {
    if (activeSymptom === symptom) {
      setActiveSymptom(null);
    } else {
      setActiveSymptom(symptom);
      const listElement = document.getElementById('doctors-section');
      if (listElement) {
        listElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="relative bg-gradient-to-b from-brand-50 via-white to-slate-50 pt-9 pb-12 border-b border-slate-200">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-200/30 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Main Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100/80 border border-brand-200 text-brand-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>India's Verified Doctor OPD Timings (IST) & Slot Allotment Network</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Consult Top Doctors in <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-teal-600 to-emerald-600">{selectedCity}</span> for Any Health Problem
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Check live hospital OPD schedules, cabin allotments, authentic Indian patient reviews, consultation fees in ₹, and generate your direct token pass.
          </p>
        </div>

        {/* Search Bar Container with "Use Current Location" */}
        <div className="mt-8 max-w-4xl mx-auto bg-white p-2.5 sm:p-3 rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/80">
          <div className="flex flex-col md:flex-row items-stretch gap-2">
            {/* Primary Search Input */}
            <div className="relative flex-1 flex items-center bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-200 focus-within:border-brand-500 focus-within:bg-white transition-all">
              <Search className="w-5 h-5 text-slate-400 shrink-0 mr-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Doctor name, Specialty (e.g. Cardiology), or Problem (e.g. Fever, Knee pain)..."
                className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Hospital Selector */}
            <div className="flex items-center bg-slate-50 rounded-xl px-3 py-2.5 border border-slate-200 focus-within:border-brand-500 focus-within:bg-white md:w-64 transition-all">
              <MapPin className="w-4 h-4 text-brand-600 shrink-0 mr-1.5" />
              <select
                value={selectedHospitalId}
                onChange={(e) => setSelectedHospitalId(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm text-slate-800 focus:outline-none cursor-pointer font-medium"
              >
                <option value="all">All Hospitals & Clinics</option>
                {HOSPITALS.map((hosp) => (
                  <option key={hosp.id} value={hosp.id}>
                    {hosp.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Use My Current Location GPS Button */}
            <button
              type="button"
              onClick={detectUserLocation}
              disabled={isLocating}
              className="px-3.5 py-2.5 bg-slate-100 hover:bg-brand-50 text-brand-700 border border-slate-200 hover:border-brand-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shrink-0"
              title="Detect your exact GPS location in India"
            >
              {isLocating ? (
                <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
              ) : (
                <LocateFixed className="w-4 h-4 text-brand-600" />
              )}
              <span className="whitespace-nowrap">{isLocating ? 'Locating...' : 'Use My Current Location'}</span>
            </button>

            {/* Find Button */}
            <button
              onClick={() => {
                const list = document.getElementById('doctors-section');
                if (list) list.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-brand-600/25 transition-all flex items-center justify-center gap-2"
            >
              <Stethoscope className="w-4 h-4" />
              <span>Search Doctors</span>
            </button>
          </div>
        </div>

        {/* Popular Symptoms Tags */}
        <div className="mt-5 max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
              <span>Common Health Problems in India:</span>
              {activeSymptom && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-600 text-white text-[11px] font-bold">
                  Active: {activeSymptom}
                  <button onClick={() => setActiveSymptom(null)}>
                    <X className="w-3 h-3 ml-0.5 hover:text-red-200" />
                  </button>
                </span>
              )}
            </span>

            <button
              onClick={openSymptomChecker}
              className="text-xs font-semibold text-brand-600 hover:text-brand-800 flex items-center gap-1 hover:underline"
            >
              <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
              Not sure which specialist to choose? Symptom Guide
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {POPULAR_SYMPTOMS.map((item) => {
              const isSelected = activeSymptom === item.symptom;
              return (
                <button
                  key={item.symptom}
                  onClick={() => handleSymptomClick(item.symptom)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-brand-600 text-white border-brand-600 shadow-sm font-semibold'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-brand-300 hover:bg-brand-50/60'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            {(searchQuery || activeSymptom || selectedHospitalId !== 'all') && (
              <button
                onClick={resetFilters}
                className="text-xs px-2.5 py-1.5 rounded-lg text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 font-medium transition-colors"
              >
                Reset All
              </button>
            )}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto pt-6 border-t border-slate-200/80">
          <div className="flex items-center gap-2.5 text-xs text-slate-600">
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Zero Booking Charges</p>
              <p className="text-[11px] text-slate-500">Pay fee (₹) directly at hospital</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-slate-600">
            <div className="p-2 rounded-lg bg-brand-50 text-brand-600">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Live Indian Timings</p>
              <p className="text-[11px] text-slate-500">Exact IST Morning & Evening shifts</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-slate-600">
            <div className="p-2 rounded-lg bg-purple-50 text-purple-600">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">AIIMS & PGI Doctors</p>
              <p className="text-[11px] text-slate-500">Top certified medical specialists</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-slate-600">
            <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Instant Allotment</p>
              <p className="text-[11px] text-slate-500">Digital OPD Queue Token</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
