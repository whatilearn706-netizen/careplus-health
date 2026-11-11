import { Hospital } from '../types/doctor';

export const HOSPITALS: Hospital[] = [
  {
    id: 'metro-super-speciality',
    name: 'Metro City Super Speciality Hospital',
    city: 'New York / Metro',
    address: '452 Lexington Avenue, Midtown',
    area: 'Midtown East',
    rating: 4.8,
    emergencyContact: '+1 (800) 555-0199',
    departments: ['Cardiology', 'Neurology', 'Orthopedics', 'Emergency & Trauma', 'Pediatrics'],
    facilities: ['24/7 Emergency Care', 'Advanced MRI/CT', 'Robotic Surgery', 'Modern ICU', 'Valet Parking', 'In-house Pharmacy'],
    bedsCount: 450,
    imageUrl: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'st-jude-memorial',
    name: 'St. Jude Memorial Health Centre',
    city: 'New York / Metro',
    address: '128 Parkside Blvd, Downtown',
    area: 'Downtown Health District',
    rating: 4.7,
    emergencyContact: '+1 (800) 555-0245',
    departments: ['General Medicine', 'Dermatology', 'Gynecology', 'ENT', 'Psychiatry'],
    facilities: ['24/7 Diagnostics Lab', 'Day Care Surgery', 'Women & Child Wing', 'Cafeteria', 'Telemedicine Hub'],
    bedsCount: 320,
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'apollo-apex-hospital',
    name: 'Apex Care Multi-Speciality Institute',
    city: 'New York / Metro',
    address: '89 University Parkway, Westside',
    area: 'West University',
    rating: 4.9,
    emergencyContact: '+1 (800) 555-0377',
    departments: ['Oncology', 'Cardiology', 'Gastroenterology', 'Ophthalmology', 'Orthopedics'],
    facilities: ['Comprehensive Cancer Center', 'Cardiac Cath Lab', 'NABH Accredited', 'International Patient Lounge'],
    bedsCount: 600,
    imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'greenfield-childrens-womens',
    name: 'Greenfield Women & Children Care Center',
    city: 'New York / Metro',
    address: '710 Oak Ridge Drive, Suburb North',
    area: 'North Greenfield',
    rating: 4.9,
    emergencyContact: '+1 (800) 555-0488',
    departments: ['Pediatrics', 'Gynecology', 'Neonatology', 'Dermatology', 'Psychiatry'],
    facilities: ['NICU Level 4', 'Pediatric Emergency', 'Parent Lactation Suites', 'Sensory Play Clinic'],
    bedsCount: 220,
    imageUrl: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'beacon-prime-clinic',
    name: 'Beacon Prime Outpatient & Surgery Clinic',
    city: 'New York / Metro',
    address: '14 Elm Street, Financial District',
    area: 'Financial District',
    rating: 4.6,
    emergencyContact: '+1 (800) 555-0566',
    departments: ['General Medicine', 'Dermatology', 'Ophthalmology', 'ENT', 'Dentistry'],
    facilities: ['Fast Track Consultation', 'Digital X-Ray', 'Minor Procedure Suite', 'Express Pharmacy'],
    bedsCount: 50,
    imageUrl: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=800&q=80'
  }
];
