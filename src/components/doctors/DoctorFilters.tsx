import React from 'react';
import { 
  Filter, 
  RotateCcw, 
  Stethoscope, 
  Building2, 
  DollarSign, 
  Star,
  Video,
  UserCheck
} from 'lucide-react';
import { useDoctorFilter } from '../../context/DoctorFilterContext';
import { SPECIALTIES } from '../../data/specialties';
import { HOSPITALS } from '../../data/hospitals';
import { SpecialtyId } from '../../types/doctor';

export const DoctorFilters: React.FC = () => {
  const {
    selectedSpecialty,
    setSelectedSpecialty,
    selectedHospitalId,
    setSelectedHospitalId,
    selectedMode,
    setSelectedMode,
    maxFee,
    setMaxFee,
    minRating,
    setMinRating,
    resetFilters,
  } = useDoctorFilter();

  return (
    <aside className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
          <Filter className="w-4 h-4 text-brand-600" />
          <span>Filters</span>
        </div>
        <button
          onClick={resetFilters}
          className="text-xs text-brand-600 hover:text-brand-800 font-semibold flex items-center gap-1 hover:underline"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Specialty Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Stethoscope className="w-3.5 h-3.5 text-brand-500" />
          Medical Specialty
        </label>
        <select
          value={selectedSpecialty}
          onChange={(e) => setSelectedSpecialty(e.target.value as SpecialtyId | 'all')}
          className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500"
        >
          <option value="all">All Specialties ({SPECIALTIES.length})</option>
          {SPECIALTIES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Hospital Affiliation Filter */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 text-brand-500" />
          Hospital / Clinic
        </label>
        <select
          value={selectedHospitalId}
          onChange={(e) => setSelectedHospitalId(e.target.value)}
          className="w-full text-xs font-medium p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-500"
        >
          <option value="all">All Partner Hospitals</option>
          {HOSPITALS.map((h) => (
            <option key={h.id} value={h.id}>
              {h.name}
            </option>
          ))}
        </select>
      </div>

      {/* Consultation Mode */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Consultation Type
        </label>
        <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setSelectedMode('all')}
            className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
              selectedMode === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedMode('in-person')}
            className={`py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1 transition-all ${
              selectedMode === 'in-person'
                ? 'bg-white text-brand-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-3 h-3" />
            Clinic
          </button>
          <button
            onClick={() => setSelectedMode('video')}
            className={`py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1 transition-all ${
              selectedMode === 'video'
                ? 'bg-white text-brand-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Video className="w-3 h-3" />
            Video
          </button>
        </div>
      </div>

      {/* Max Consultation Fee */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label className="font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
            Max Fee:
          </label>
          <span className="font-extrabold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-md border border-brand-200">
            ${maxFee}
          </span>
        </div>
        <input
          type="range"
          min="50"
          max="200"
          step="10"
          value={maxFee}
          onChange={(e) => setMaxFee(Number(e.target.value))}
          className="w-full accent-brand-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>$50</span>
          <span>$125</span>
          <span>$200+</span>
        </div>
      </div>

      {/* Doctor Rating */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          Minimum Rating
        </label>
        <div className="flex flex-wrap gap-1.5">
          {[0, 4.5, 4.8].map((rating) => (
            <button
              key={rating}
              onClick={() => setMinRating(rating)}
              className={`text-xs px-2.5 py-1 rounded-lg border font-semibold transition-all ${
                minRating === rating
                  ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {rating === 0 ? 'Any Rating' : `${rating} ★ & above`}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};
