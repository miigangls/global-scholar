export interface UserProfile {
  id: string;
  personalInfo: {
    fullName: string;
    birthDate: string;
    nationality: string;
  };
  academicInfo: {
    educationLevel: EducationLevel;
    studyArea: StudyArea;
    gpa: number;
    gpaScale: GPAScale;
  };
  languages: Language[];
  createdAt: string;
  updatedAt: string;
}

export type EducationLevel = 'high_school' | 'undergraduate' | 'specialization' | 'masters' | 'doctorate';

export type StudyArea = 'ingenieria' | 'ciencias' | 'humanidades' | 'ciencias-sociales' | 'artes' | 'negocios' | 'ciencias-salud';

export type GPAScale = '0-10' | '0-100' | '0-4' | '0-20';

export interface Language {
  name: string;
  level: 'basic' | 'intermediate' | 'advanced' | 'native';
}

export interface Scholarship {
  id: string;
  name: string;
  institution: string;
  country: string;
  description: string;
  requirements: Requirements;
  benefits: Benefit[];
  documents: string[];
  deadlines: Deadlines;
  officialUrl: string;
  tags: string[];
}

export interface Requirements {
  educationLevel: EducationLevel[];
  minGPA: number;
  gpaScale: GPAScale;
  maxAge: number | null;
  studyAreas: StudyArea[];
  requiredLanguages: Language[];
}

export interface Benefit {
  type: 'tuition' | 'accommodation' | 'stipend' | 'travel' | 'insurance' | 'materials';
  description: string;
  amount?: number;
  currency?: string;
}

export interface Deadlines {
  applicationOpen: string;
  applicationDeadline: string;
  notificationDate: string;
  programStart: string;
}

export interface Favorite {
  scholarshipId: string;
  userId: string;
  addedAt: string;
  reminder?: Reminder;
}

export interface Reminder {
  id: string;
  scholarshipId: string;
  reminderDate: string;
  daysBeforeDeadline: number;
  isActive: boolean;
  notified: boolean;
}

export interface CompatibilityResult {
  score: number;
  details: {
    educationLevel: boolean;
    gpa: boolean;
    studyArea: boolean;
    languages: boolean;
    age: boolean;
  };
  missingRequirements: string[];
}

export interface AlternativeScholarship {
  scholarship: Scholarship;
  compatibility: number;
  similarity: number;
  reasons: string[];
}