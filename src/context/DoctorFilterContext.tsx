import React, { createContext, useContext, useState, useMemo } from 'react';
import { DOCTORS } from '../data/doctors';
import { Doctor, SpecialtyId } from '../types/doctor';
import { SPECIALTIES } from '../data/specialties';

export type SortOption = 'recommended' | 'rating' | 'experience' | 'fee-asc' | 'fee-desc';

interface DoctorFilterContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedSpecialty: SpecialtyId | 'all';
  setSelectedSpecialty: (specialty: SpecialtyId | 'all') => void;
  selectedHospitalId: string | 'all';
  setSelectedHospitalId: (hospitalId: string | 'all') => void;
  selectedMode: 'all' | 'in-person' | 'video';
  setSelectedMode: (mode: 'all' | 'in-person' | 'video') => void;
  maxFee: number;
  setMaxFee: (fee: number) => void;
  minRating: number;
  setMinRating: (rating: number) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  activeSymptom: string | null;
  setActiveSymptom: (symptom: string | null) => void;
  resetFilters: () => void;
  filteredDoctors: Doctor[];
  totalDoctorsCount: number;
}

const DoctorFilterContext = createContext<DoctorFilterContextType | undefined>(undefined);

export const DoctorFilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<SpecialtyId | 'all'>('all');
  const [selectedHospitalId, setSelectedHospitalId] = useState<string | 'all'>('all');
  const [selectedMode, setSelectedMode] = useState<'all' | 'in-person' | 'video'>('all');
  const [maxFee, setMaxFee] = useState<number>(200);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [activeSymptom, setActiveSymptom] = useState<string | null>(null);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSpecialty('all');
    setSelectedHospitalId('all');
    setSelectedMode('all');
    setMaxFee(200);
    setMinRating(0);
    setSortBy('recommended');
    setActiveSymptom(null);
  };

  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter((doctor) => {
      // 1. Search Query (check doctor name, specialty, qualifications, hospitals, and symptoms)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = doctor.name.toLowerCase().includes(q);
        const matchesSpecialty = doctor.specialtyName.toLowerCase().includes(q);
        const matchesQual = doctor.qualifications.some(k => k.toLowerCase().includes(q));
        const matchesHospital = doctor.hospitalsServing.some(h => h.hospitalName.toLowerCase().includes(q));
        
        // Find if any symptom matches specialty
        const matchingSpecialties = SPECIALTIES.filter(s => 
          s.commonSymptoms.some(sym => sym.toLowerCase().includes(q))
        ).map(s => s.id);
        const matchesSymptom = matchingSpecialties.includes(doctor.specialtyId);

        if (!matchesName && !matchesSpecialty && !matchesQual && !matchesHospital && !matchesSymptom) {
          return false;
        }
      }

      // 2. Specialty Filter
      if (selectedSpecialty !== 'all' && doctor.specialtyId !== selectedSpecialty) {
        return false;
      }

      // 3. Hospital Filter
      if (selectedHospitalId !== 'all') {
        const servesAtHospital = doctor.hospitalsServing.some(h => h.hospitalId === selectedHospitalId);
        if (!servesAtHospital) return false;
      }

      // 4. Mode
      if (selectedMode === 'video' && doctor.consultationFee.videoFee <= 0) {
        return false;
      }

      // 5. Fee
      const fee = selectedMode === 'video' 
        ? doctor.consultationFee.videoFee 
        : doctor.consultationFee.inPersonFee;
      if (fee > maxFee) {
        return false;
      }

      // 6. Rating
      if (doctor.rating < minRating) {
        return false;
      }

      // 7. Active Symptom filter
      if (activeSymptom) {
        const spec = SPECIALTIES.find(s => s.id === doctor.specialtyId);
        if (!spec || !spec.commonSymptoms.some(s => s.toLowerCase() === activeSymptom.toLowerCase())) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
      if (sortBy === 'fee-asc') return a.consultationFee.inPersonFee - b.consultationFee.inPersonFee;
      if (sortBy === 'fee-desc') return b.consultationFee.inPersonFee - a.consultationFee.inPersonFee;
      // recommended: top rated first, then experience
      return b.rating * 10 + b.experienceYears - (a.rating * 10 + a.experienceYears);
    });
  }, [searchQuery, selectedSpecialty, selectedHospitalId, selectedMode, maxFee, minRating, sortBy, activeSymptom]);

  return (
    <DoctorFilterContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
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
        sortBy,
        setSortBy,
        activeSymptom,
        setActiveSymptom,
        resetFilters,
        filteredDoctors,
        totalDoctorsCount: DOCTORS.length,
      }}
    >
      {children}
    </DoctorFilterContext.Provider>
  );
};

export const useDoctorFilter = () => {
  const context = useContext(DoctorFilterContext);
  if (!context) {
    throw new Error('useDoctorFilter must be used within DoctorFilterProvider');
  }
  return context;
};
