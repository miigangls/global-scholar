import { Injectable } from '@angular/core';
import { StorageService } from './storage';
import { UserProfile, EducationLevel, StudyArea, GPAScale, Language } from '../models/scholarship.model';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private currentProfile: UserProfile | null = null;

  constructor(private storage: StorageService) {
    this.loadProfile();
  }

  async loadProfile(): Promise<UserProfile | null> {
    this.currentProfile = await this.storage.getProfile();
    return this.currentProfile;
  }

  async createProfile(profileData: {
    fullName: string;
    birthDate: string;
    nationality: string;
    educationLevel: EducationLevel;
    studyArea: StudyArea;
    gpa: number;
    gpaScale: GPAScale;
    languages: Language[];
  }): Promise<UserProfile> {
    const profile: UserProfile = {
      id: this.generateId(),
      personalInfo: {
        fullName: profileData.fullName,
        birthDate: profileData.birthDate,
        nationality: profileData.nationality
      },
      academicInfo: {
        educationLevel: profileData.educationLevel,
        studyArea: profileData.studyArea,
        gpa: profileData.gpa,
        gpaScale: profileData.gpaScale
      },
      languages: profileData.languages,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await this.storage.saveProfile(profile);
    this.currentProfile = profile;
    return profile;
  }

  async updateProfile(updates: Partial<UserProfile>): Promise<UserProfile | null> {
    if (!this.currentProfile) return null;

    const updatedProfile = {
      ...this.currentProfile,
      ...updates,
      updatedAt: new Date().toISOString()
    };

    await this.storage.updateProfile(updatedProfile);
    this.currentProfile = updatedProfile;
    return updatedProfile;
  }

  getCurrentProfile(): UserProfile | null {
    return this.currentProfile;
  }

  async hasProfile(): Promise<boolean> {
    const profile = await this.storage.getProfile();
    return profile !== null;
  }

  async deleteProfile(): Promise<void> {
    await this.storage.deleteProfile();
    this.currentProfile = null;
  }

  calculateAge(birthDate: string): number {
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  }

  convertGPA(gpa: number, fromScale: GPAScale, toScale: GPAScale): number {
    // Primero convertir a escala 0-10
    let normalizedGPA = gpa;
    
    switch (fromScale) {
      case '0-4':
        normalizedGPA = (gpa / 4) * 10;
        break;
      case '0-100':
        normalizedGPA = gpa / 10;
        break;
      case '0-20':
        normalizedGPA = (gpa / 20) * 10;
        break;
      case '0-10':
        normalizedGPA = gpa;
        break;
    }

    // Luego convertir a la escala objetivo
    switch (toScale) {
      case '0-4':
        return (normalizedGPA / 10) * 4;
      case '0-100':
        return normalizedGPA * 10;
      case '0-20':
        return (normalizedGPA / 10) * 20;
      case '0-10':
        return normalizedGPA;
    }
  }

  private generateId(): string {
    return 'profile_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
}