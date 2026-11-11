import { Doctor } from '../types/doctor';

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-sarah-jenkins',
    name: 'Dr. Sarah Jenkins, MD',
    gender: 'Female',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'cardiology',
    specialtyName: 'Interventional Cardiology',
    qualifications: ['MBBS', 'MD (Cardiology)', 'FACC (Fellow American College of Cardiology)'],
    experienceYears: 16,
    rating: 4.9,
    reviewCount: 148,
    languages: ['English', 'Spanish'],
    about: 'Dr. Sarah Jenkins is an acclaimed interventional cardiologist with over 16 years of expertise in preventative cardiology, coronary angioplasty, heart failure management, and hypertension treatments. Known for her patient-centered listening and evidence-based approach.',
    primaryHospitalId: 'metro-super-speciality',
    hospitalsServing: [
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        department: 'Cardiology Center of Excellence',
        roomNumber: 'OPD Suite 304, 3rd Floor',
        opdDays: 'Mon, Tue, Thu, Fri',
        consultationFee: 120
      },
      {
        hospitalId: 'apollo-apex-hospital',
        hospitalName: 'Apex Care Multi-Speciality Institute',
        department: 'Cardiovascular Wing',
        roomNumber: 'Consultation Room B-12',
        opdDays: 'Wed, Sat',
        consultationFee: 140
      }
    ],
    timings: [
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        roomNumber: 'OPD Suite 304',
        days: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
        timeRange: '09:00 AM - 01:30 PM',
        period: 'Morning',
        sessionNote: 'Walk-ins & scheduled token allotments'
      },
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        roomNumber: 'OPD Suite 304',
        days: ['Monday', 'Thursday'],
        timeRange: '04:00 PM - 07:30 PM',
        period: 'Evening',
        sessionNote: 'Post-work evening consultations'
      },
      {
        hospitalId: 'apollo-apex-hospital',
        hospitalName: 'Apex Care Multi-Speciality Institute',
        roomNumber: 'Consultation Room B-12',
        days: ['Wednesday', 'Saturday'],
        timeRange: '10:00 AM - 02:00 PM',
        period: 'Morning',
        sessionNote: 'Advanced diagnostic reviews'
      }
    ],
    consultationFee: {
      inPersonFee: 120,
      videoFee: 85,
      followUpFreeDays: 7
    },
    reviews: [
      {
        id: 'rev-1',
        patientName: 'Robert Vance',
        date: '3 days ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '< 10 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Dr. Jenkins took immediate time to review my ECG and blood pressure readings. She explained my condition in clear terms without panic. My chest tightness has resolved completely after her prescribed medication.',
        helpfulCount: 34
      },
      {
        id: 'rev-2',
        patientName: 'Eleanor Martinez',
        date: '2 weeks ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '15 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Very polite, extremely knowledgeable. The hospital OPD allotment was seamless, token was called right on time.',
        helpfulCount: 19
      }
    ],
    nextAvailableSlot: 'Today at 03:30 PM',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-aravind-nair',
    name: 'Dr. Aravind Nair, MD',
    gender: 'Male',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'neurology',
    specialtyName: 'Neurology & Stroke Care',
    qualifications: ['MBBS', 'DM (Neurology)', 'Fellowship in Headache Medicine'],
    experienceYears: 14,
    rating: 4.8,
    reviewCount: 112,
    languages: ['English', 'Hindi', 'Malayalam'],
    about: 'Specialist in migraine alleviation, chronic headaches, nerve pain, neuropathy, and movement disorders. Dr. Nair emphasizes comprehensive neurological assessment and personalized rehabilitation protocols.',
    primaryHospitalId: 'metro-super-speciality',
    hospitalsServing: [
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        department: 'Neurosciences Institute',
        roomNumber: 'Room 412, 4th Floor',
        opdDays: 'Mon, Wed, Fri',
        consultationFee: 110
      },
      {
        hospitalId: 'st-jude-memorial',
        hospitalName: 'St. Jude Memorial Health Centre',
        department: 'Neurology Clinic',
        roomNumber: 'Cabin 204',
        opdDays: 'Tue, Thu, Sat',
        consultationFee: 95
      }
    ],
    timings: [
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        roomNumber: 'Room 412',
        days: ['Monday', 'Wednesday', 'Friday'],
        timeRange: '10:00 AM - 02:00 PM',
        period: 'Morning'
      },
      {
        hospitalId: 'st-jude-memorial',
        hospitalName: 'St. Jude Memorial Health Centre',
        roomNumber: 'Cabin 204',
        days: ['Tuesday', 'Thursday', 'Saturday'],
        timeRange: '03:00 PM - 07:00 PM',
        period: 'Evening'
      }
    ],
    consultationFee: {
      inPersonFee: 110,
      videoFee: 75,
      followUpFreeDays: 5
    },
    reviews: [
      {
        id: 'rev-3',
        patientName: 'David Chen',
        date: '1 week ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '20 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Had severe recurring migraines for 2 years. Dr. Nair corrected my prescription and provided lifestyle tracking. In just one month, frequency dropped significantly.',
        helpfulCount: 22
      }
    ],
    nextAvailableSlot: 'Tomorrow at 10:15 AM',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-elena-rostova',
    name: 'Dr. Elena Rostova',
    gender: 'Female',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813571-638f026385a4?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'dermatology',
    specialtyName: 'Dermatology & Aesthetic Medicine',
    qualifications: ['MBBS', 'MD (Dermatology)', 'Board Certified Dermatologist'],
    experienceYears: 11,
    rating: 4.9,
    reviewCount: 204,
    languages: ['English', 'Russian'],
    about: 'Dr. Rostova specializes in clinical dermatology, stubborn acne, fungal infections, eczema, hair loss/PRP therapies, and laser skin treatments. Known for gentle, highly effective medical care.',
    primaryHospitalId: 'st-jude-memorial',
    hospitalsServing: [
      {
        hospitalId: 'st-jude-memorial',
        hospitalName: 'St. Jude Memorial Health Centre',
        department: 'Dermatology & Cosmetology',
        roomNumber: 'Clinic 108, 1st Floor',
        opdDays: 'Mon - Fri',
        consultationFee: 85
      },
      {
        hospitalId: 'beacon-prime-clinic',
        hospitalName: 'Beacon Prime Outpatient & Surgery Clinic',
        department: 'Skin & Laser Suite',
        roomNumber: 'Suite 3',
        opdDays: 'Saturday',
        consultationFee: 90
      }
    ],
    timings: [
      {
        hospitalId: 'st-jude-memorial',
        hospitalName: 'St. Jude Memorial Health Centre',
        roomNumber: 'Clinic 108',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeRange: '09:30 AM - 01:00 PM',
        period: 'Morning'
      },
      {
        hospitalId: 'beacon-prime-clinic',
        hospitalName: 'Beacon Prime Outpatient & Surgery Clinic',
        roomNumber: 'Suite 3',
        days: ['Saturday'],
        timeRange: '11:00 AM - 04:00 PM',
        period: 'Afternoon'
      }
    ],
    consultationFee: {
      inPersonFee: 85,
      videoFee: 60,
      followUpFreeDays: 7
    },
    reviews: [
      {
        id: 'rev-4',
        patientName: 'Sophia Miller',
        date: '5 days ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '< 10 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Cured my persistent contact dermatitis when other treatments failed. Clear instructions and zero unnecessary product pushes.',
        helpfulCount: 41
      }
    ],
    nextAvailableSlot: 'Today at 05:00 PM',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-marcus-thorne',
    name: 'Dr. Marcus Thorne, MS, FRCS',
    gender: 'Male',
    avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'orthopedics',
    specialtyName: 'Orthopedic Surgery & Joint Replacement',
    qualifications: ['MBBS', 'MS (Ortho)', 'FRCS (Orthopedic Surgery, UK)'],
    experienceYears: 19,
    rating: 4.8,
    reviewCount: 165,
    languages: ['English', 'German'],
    about: 'Expert in knee and hip joint replacements, arthroscopic knee surgeries, sports ligament tears (ACL/MCL), and acute spinal back pain rehabilitation.',
    primaryHospitalId: 'apollo-apex-hospital',
    hospitalsServing: [
      {
        hospitalId: 'apollo-apex-hospital',
        hospitalName: 'Apex Care Multi-Speciality Institute',
        department: 'Center for Bone & Joint Care',
        roomNumber: 'Suite 215, 2nd Floor',
        opdDays: 'Mon, Tue, Wed, Fri',
        consultationFee: 130
      },
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        department: 'Trauma & Ortho OPD',
        roomNumber: 'Cabin 110',
        opdDays: 'Thursday, Saturday',
        consultationFee: 125
      }
    ],
    timings: [
      {
        hospitalId: 'apollo-apex-hospital',
        hospitalName: 'Apex Care Multi-Speciality Institute',
        roomNumber: 'Suite 215',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
        timeRange: '09:00 AM - 01:00 PM',
        period: 'Morning'
      },
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        roomNumber: 'Cabin 110',
        days: ['Thursday', 'Saturday'],
        timeRange: '02:00 PM - 06:00 PM',
        period: 'Afternoon'
      }
    ],
    consultationFee: {
      inPersonFee: 130,
      videoFee: 90,
      followUpFreeDays: 10
    },
    reviews: [
      {
        id: 'rev-5',
        patientName: 'Gregory House',
        date: '2 weeks ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '15 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Accurately diagnosed my meniscus tear and suggested physical therapy before any surgery. Very transparent and honest.',
        helpfulCount: 28
      }
    ],
    nextAvailableSlot: 'Tomorrow at 11:30 AM',
    isVerified: true
  },
  {
    id: 'doc-priya-sharma',
    name: 'Dr. Priya Sharma, MD',
    gender: 'Female',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'pediatrics',
    specialtyName: 'Pediatrics & Neonatal Care',
    qualifications: ['MBBS', 'MD (Pediatrics)', 'Fellow in Pediatric Intensive Care'],
    experienceYears: 13,
    rating: 4.9,
    reviewCount: 230,
    languages: ['English', 'Hindi'],
    about: 'Beloved pediatrician dedicated to infant healthcare, immunizations, childhood infections, nutritional growth, and pediatric asthma management.',
    primaryHospitalId: 'greenfield-childrens-womens',
    hospitalsServing: [
      {
        hospitalId: 'greenfield-childrens-womens',
        hospitalName: 'Greenfield Women & Children Care Center',
        department: 'Pediatric Clinic',
        roomNumber: 'Room 102, Child Wing',
        opdDays: 'Mon - Sat',
        consultationFee: 75
      }
    ],
    timings: [
      {
        hospitalId: 'greenfield-childrens-womens',
        hospitalName: 'Greenfield Women & Children Care Center',
        roomNumber: 'Room 102',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        timeRange: '09:00 AM - 02:00 PM',
        period: 'Morning'
      },
      {
        hospitalId: 'greenfield-childrens-womens',
        hospitalName: 'Greenfield Women & Children Care Center',
        roomNumber: 'Room 102',
        days: ['Monday', 'Wednesday', 'Friday'],
        timeRange: '05:00 PM - 08:00 PM',
        period: 'Evening'
      }
    ],
    consultationFee: {
      inPersonFee: 75,
      videoFee: 50,
      followUpFreeDays: 7
    },
    reviews: [
      {
        id: 'rev-6',
        patientName: 'Samantha Green',
        date: '4 days ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '< 10 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Dr. Priya made my 4-year old feel completely comfortable during vaccination. Always answers follow-up messages on the portal promptly!',
        helpfulCount: 52
      }
    ],
    nextAvailableSlot: 'Today at 05:15 PM',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-james-wilson',
    name: 'Dr. James Wilson, MD',
    gender: 'Male',
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'general-medicine',
    specialtyName: 'Internal & General Medicine',
    qualifications: ['MBBS', 'MD (Internal Medicine)', 'PG Dip in Diabetology'],
    experienceYears: 18,
    rating: 4.8,
    reviewCount: 310,
    languages: ['English'],
    about: 'Compassionate family physician dealing with chronic diabetes, hypertension, infectious viral diseases, lipid disorders, thyroid health, and full-body health checks.',
    primaryHospitalId: 'beacon-prime-clinic',
    hospitalsServing: [
      {
        hospitalId: 'beacon-prime-clinic',
        hospitalName: 'Beacon Prime Outpatient & Surgery Clinic',
        department: 'General OPD',
        roomNumber: 'Cabin 1, Ground Floor',
        opdDays: 'Mon - Fri',
        consultationFee: 60
      },
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        department: 'Internal Medicine Wing',
        roomNumber: 'Room 201',
        opdDays: 'Tue, Thu',
        consultationFee: 70
      }
    ],
    timings: [
      {
        hospitalId: 'beacon-prime-clinic',
        hospitalName: 'Beacon Prime Outpatient & Surgery Clinic',
        roomNumber: 'Cabin 1',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeRange: '08:30 AM - 01:30 PM',
        period: 'Morning'
      },
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        roomNumber: 'Room 201',
        days: ['Tuesday', 'Thursday'],
        timeRange: '03:00 PM - 07:00 PM',
        period: 'Evening'
      }
    ],
    consultationFee: {
      inPersonFee: 60,
      videoFee: 45,
      followUpFreeDays: 5
    },
    reviews: [
      {
        id: 'rev-7',
        patientName: 'Alan Brody',
        date: '1 week ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '10 mins',
        treatmentOutcome: 'Excellent',
        comment: 'The go-to family doctor. Thorough diagnostic checks without pushing for unnecessary tests. Very reasonable fee.',
        helpfulCount: 37
      }
    ],
    nextAvailableSlot: 'Today at 02:30 PM',
    isVerified: true
  },
  {
    id: 'doc-ananya-roy',
    name: 'Dr. Ananya Roy, MS, DNB',
    gender: 'Female',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813571-638f026385a4?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'gynecology',
    specialtyName: 'Obstetrics & Gynecology',
    qualifications: ['MBBS', 'MS (OBG)', 'Fellow in Reproductive Medicine & Laparoscopy'],
    experienceYears: 15,
    rating: 4.9,
    reviewCount: 188,
    languages: ['English', 'Bengali', 'Hindi'],
    about: 'Specialized in high-risk pregnancy care, PCOS/PCOD reversal programs, minimally invasive laparoscopic surgery, and adolescent gynecological health.',
    primaryHospitalId: 'greenfield-childrens-womens',
    hospitalsServing: [
      {
        hospitalId: 'greenfield-childrens-womens',
        hospitalName: 'Greenfield Women & Children Care Center',
        department: 'Maternal & Women Wellness',
        roomNumber: 'Suite 205, 2nd Floor',
        opdDays: 'Mon, Wed, Fri, Sat',
        consultationFee: 95
      },
      {
        hospitalId: 'st-jude-memorial',
        hospitalName: 'St. Jude Memorial Health Centre',
        department: 'Women Health Unit',
        roomNumber: 'Room 302',
        opdDays: 'Tue, Thu',
        consultationFee: 90
      }
    ],
    timings: [
      {
        hospitalId: 'greenfield-childrens-womens',
        hospitalName: 'Greenfield Women & Children Care Center',
        roomNumber: 'Suite 205',
        days: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
        timeRange: '10:00 AM - 02:00 PM',
        period: 'Morning'
      },
      {
        hospitalId: 'st-jude-memorial',
        hospitalName: 'St. Jude Memorial Health Centre',
        roomNumber: 'Room 302',
        days: ['Tuesday', 'Thursday'],
        timeRange: '04:00 PM - 07:30 PM',
        period: 'Evening'
      }
    ],
    consultationFee: {
      inPersonFee: 95,
      videoFee: 65,
      followUpFreeDays: 7
    },
    reviews: [
      {
        id: 'rev-8',
        patientName: 'Lisa Kudrow',
        date: '1 week ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '15 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Guided me seamlessly throughout my pregnancy journey. The hospital environment was clean and token allotment was very organized.',
        helpfulCount: 29
      }
    ],
    nextAvailableSlot: 'Tomorrow at 10:45 AM',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-richard-foster',
    name: 'Dr. Richard Foster, MD, Ph.D.',
    gender: 'Male',
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'psychiatry',
    specialtyName: 'Psychiatry & Behavioral Health',
    qualifications: ['MBBS', 'MD (Psychiatry)', 'Ph.D. in Cognitive Neurosciences'],
    experienceYears: 17,
    rating: 4.9,
    reviewCount: 142,
    languages: ['English', 'French'],
    about: 'Dedicated to treating anxiety disorders, adult ADHD, depressive episodes, sleep cycle disturbances, and workplace burnout through combined psychotherapy and pharmacotherapy.',
    primaryHospitalId: 'st-jude-memorial',
    hospitalsServing: [
      {
        hospitalId: 'st-jude-memorial',
        hospitalName: 'St. Jude Memorial Health Centre',
        department: 'Mind Wellness Wing',
        roomNumber: 'Suite 405 (Quiet Zone)',
        opdDays: 'Mon - Fri',
        consultationFee: 140
      }
    ],
    timings: [
      {
        hospitalId: 'st-jude-memorial',
        hospitalName: 'St. Jude Memorial Health Centre',
        roomNumber: 'Suite 405',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeRange: '11:00 AM - 05:00 PM',
        period: 'Afternoon',
        sessionNote: 'Confidential 45-min slots'
      }
    ],
    consultationFee: {
      inPersonFee: 140,
      videoFee: 110,
      followUpFreeDays: 14
    },
    reviews: [
      {
        id: 'rev-9',
        patientName: 'Michael Scott',
        date: '3 weeks ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '< 5 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Safe, empathetic space. Dr. Foster helped me understand my panic triggers and regain sleep quality without heavy sedative dependency.',
        helpfulCount: 45
      }
    ],
    nextAvailableSlot: 'Today at 04:00 PM',
    isVerified: true,
    isTopRated: true
  },
  {
    id: 'doc-tanya-alvarez',
    name: 'Dr. Tanya Alvarez, MS',
    gender: 'Female',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'ophthalmology',
    specialtyName: 'Ophthalmology & Cornea Specialist',
    qualifications: ['MBBS', 'MS (Ophthalmology)', 'Cornea & Refractive Laser Fellowship'],
    experienceYears: 12,
    rating: 4.8,
    reviewCount: 96,
    languages: ['English', 'Spanish'],
    about: 'Expert in LASIK, cataract phacoemulsification, computer vision syndrome, glaucoma monitoring, and diabetic retinopathy screening.',
    primaryHospitalId: 'apollo-apex-hospital',
    hospitalsServing: [
      {
        hospitalId: 'apollo-apex-hospital',
        hospitalName: 'Apex Care Multi-Speciality Institute',
        department: 'Advanced Eye Care Center',
        roomNumber: 'Room 105, 1st Floor',
        opdDays: 'Mon, Tue, Thu, Sat',
        consultationFee: 80
      },
      {
        hospitalId: 'beacon-prime-clinic',
        hospitalName: 'Beacon Prime Outpatient & Surgery Clinic',
        department: 'Vision Clinic',
        roomNumber: 'Room 4',
        opdDays: 'Wed, Fri',
        consultationFee: 75
      }
    ],
    timings: [
      {
        hospitalId: 'apollo-apex-hospital',
        hospitalName: 'Apex Care Multi-Speciality Institute',
        roomNumber: 'Room 105',
        days: ['Monday', 'Tuesday', 'Thursday', 'Saturday'],
        timeRange: '09:00 AM - 01:00 PM',
        period: 'Morning'
      },
      {
        hospitalId: 'beacon-prime-clinic',
        hospitalName: 'Beacon Prime Outpatient & Surgery Clinic',
        roomNumber: 'Room 4',
        days: ['Wednesday', 'Friday'],
        timeRange: '02:00 PM - 06:00 PM',
        period: 'Afternoon'
      }
    ],
    consultationFee: {
      inPersonFee: 80,
      videoFee: 50,
      followUpFreeDays: 7
    },
    reviews: [
      {
        id: 'rev-10',
        patientName: 'Karen Filipelli',
        date: '2 weeks ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '15 mins',
        treatmentOutcome: 'Excellent',
        comment: 'Thorough eye pressure test and computerized refraction. My eye strain headache vanished with her precise prescription.',
        helpfulCount: 16
      }
    ],
    nextAvailableSlot: 'Tomorrow at 09:30 AM',
    isVerified: true
  },
  {
    id: 'doc-samuel-choi',
    name: 'Dr. Samuel Choi, MS (ENT)',
    gender: 'Male',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    specialtyId: 'ent',
    specialtyName: 'Ear, Nose & Throat (ENT) Specialist',
    qualifications: ['MBBS', 'MS (Otorhinolaryngology)', 'Fellow in Rhinology & Sinus Endoscopy'],
    experienceYears: 14,
    rating: 4.7,
    reviewCount: 118,
    languages: ['English', 'Korean'],
    about: 'Specialist in chronic sinusitis, nasal polyps, tonsillitis, vertigo, hearing loss assessment, and snoring/sleep apnea evaluations.',
    primaryHospitalId: 'beacon-prime-clinic',
    hospitalsServing: [
      {
        hospitalId: 'beacon-prime-clinic',
        hospitalName: 'Beacon Prime Outpatient & Surgery Clinic',
        department: 'ENT & Endoscopy Unit',
        roomNumber: 'Cabin 6, 1st Floor',
        opdDays: 'Mon - Fri',
        consultationFee: 70
      },
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        department: 'Head & Neck Surgery OPD',
        roomNumber: 'Room 318',
        opdDays: 'Saturday',
        consultationFee: 85
      }
    ],
    timings: [
      {
        hospitalId: 'beacon-prime-clinic',
        hospitalName: 'Beacon Prime Outpatient & Surgery Clinic',
        roomNumber: 'Cabin 6',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeRange: '09:00 AM - 01:30 PM',
        period: 'Morning'
      },
      {
        hospitalId: 'metro-super-speciality',
        hospitalName: 'Metro City Super Speciality Hospital',
        roomNumber: 'Room 318',
        days: ['Saturday'],
        timeRange: '10:00 AM - 03:00 PM',
        period: 'Afternoon'
      }
    ],
    consultationFee: {
      inPersonFee: 70,
      videoFee: 50,
      followUpFreeDays: 5
    },
    reviews: [
      {
        id: 'rev-11',
        patientName: 'Tobias Fünke',
        date: '1 month ago',
        rating: 5,
        verifiedPatient: true,
        waitTime: '10 mins',
        treatmentOutcome: 'Good',
        comment: 'Sinus endoscopy was very gentle. Fast relief from congestion with the nasal therapy regimen.',
        helpfulCount: 14
      }
    ],
    nextAvailableSlot: 'Today at 03:00 PM',
    isVerified: true
  }
];
