import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ProfileService } from '../../services/profile';
import { EducationLevel, StudyArea, GPAScale, Language } from '../../models/scholarship.model';

@Component({
  selector: 'app-profile-creation',
  templateUrl: './profile-creation.page.html',
  styleUrls: ['./profile-creation.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProfileCreationPage {
  currentStep = 1;
  totalSteps = 4;

  fullName = '';
  birthDate = '';
  nationality = '';

  educationLevel: EducationLevel = 'undergraduate';
  studyArea: StudyArea = 'ingenieria';
  gpa = 0;
  gpaScale: GPAScale = '0-10';

  languages: Language[] = [];
  selectedLanguage = '';
  selectedLevel: 'basic' | 'intermediate' | 'advanced' | 'native' = 'intermediate';

  educationLevels = [
    { value: 'high_school', label: 'Preparatoria' },
    { value: 'undergraduate', label: 'Licenciatura/Pregrado' },
    { value: 'masters', label: 'Maestría' },
    { value: 'doctorate', label: 'Doctorado' }
  ];

  studyAreas = [
    { value: 'ingenieria', label: 'Ingeniería' },
    { value: 'ciencias', label: 'Ciencias Naturales' },
    { value: 'humanidades', label: 'Humanidades' },
    { value: 'ciencias-sociales', label: 'Ciencias Sociales' },
    { value: 'artes', label: 'Artes' },
    { value: 'negocios', label: 'Negocios' },
    { value: 'ciencias-salud', label: 'Ciencias de la Salud' }
  ];

  gpaScales = [
    { value: '0-10', label: '0-10 (México)' },
    { value: '0-100', label: '0-100' },
    { value: '0-4', label: '0-4 (GPA)' },
    { value: '0-20', label: '0-20' }
  ];

  commonLanguages = [
    'Español', 'Inglés', 'Francés', 'Alemán', 'Italiano', 
    'Portugués', 'Chino', 'Japonés', 'Coreano', 'Ruso'
  ];

  languageLevels = [
    { value: 'basic', label: 'Básico' },
    { value: 'intermediate', label: 'Intermedio' },
    { value: 'advanced', label: 'Avanzado' },
    { value: 'native', label: 'Nativo' }
  ];

  constructor(
    private profileService: ProfileService,
    private router: Router
  ) {}

  get progress(): number {
    return this.currentStep / this.totalSteps;
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  canProceed(): boolean {
    switch (this.currentStep) {
      case 1:
        return this.fullName.length > 0 && this.birthDate.length > 0 && this.nationality.length > 0;
      case 2:
        return this.gpa > 0;
      case 3:
        return true;
      case 4:
        return true;
      default:
        return false;
    }
  }

  addLanguage() {
    if (this.selectedLanguage && !this.languages.some(l => l.name === this.selectedLanguage)) {
      this.languages.push({
        name: this.selectedLanguage,
        level: this.selectedLevel
      });
      this.selectedLanguage = '';
    }
  }

  removeLanguage(language: Language) {
    this.languages = this.languages.filter(l => l !== language);
  }

  async finish() {
    try {
      await this.profileService.createProfile({
        fullName: this.fullName,
        birthDate: this.birthDate,
        nationality: this.nationality,
        educationLevel: this.educationLevel,
        studyArea: this.studyArea,
        gpa: this.gpa,
        gpaScale: this.gpaScale,
        languages: this.languages
      });

      this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
    } catch (error) {
      console.error('Error creating profile:', error);
    }
  }
}