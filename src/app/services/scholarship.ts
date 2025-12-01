import { Injectable } from '@angular/core';
import { Scholarship } from '../models/scholarship.model';

@Injectable({
  providedIn: 'root'
})
export class ScholarshipService {
  private scholarships: Scholarship[] = [];

  constructor() {
    this.loadScholarships();
  }

  async loadScholarships(): Promise<void> {
    try {
      const response = await fetch('/assets/data/scholarships.json');
      this.scholarships = await response.json();
    } catch (error) {
      console.error('Error loading scholarships:', error);
      this.scholarships = [];
    }
  }

  getAllScholarships(): Scholarship[] {
    return this.scholarships;
  }

  getScholarshipById(id: string): Scholarship | undefined {
    return this.scholarships.find(s => s.id === id);
  }

  searchScholarships(query: string): Scholarship[] {
    if (!query || query.trim() === '') {
      return this.scholarships;
    }

    const searchTerm = query.toLowerCase();
    return this.scholarships.filter(scholarship => 
      scholarship.name.toLowerCase().includes(searchTerm) ||
      scholarship.institution.toLowerCase().includes(searchTerm) ||
      scholarship.country.toLowerCase().includes(searchTerm) ||
      scholarship.description.toLowerCase().includes(searchTerm)
    );
  }

  filterScholarships(filters: {
    country?: string;
    educationLevel?: string;
    studyArea?: string;
    language?: string;
    maxDeadline?: string;
  }): Scholarship[] {
    return this.scholarships.filter(scholarship => {
      // Filter by country
      if (filters.country && scholarship.country !== filters.country) {
        return false;
      }

      // Filter by education level
      if (filters.educationLevel && 
          !scholarship.requirements.educationLevel.includes(filters.educationLevel as any)) {
        return false;
      }

      // Filter by study area
      if (filters.studyArea && 
          !scholarship.requirements.studyAreas.includes(filters.studyArea as any)) {
        return false;
      }

      // Filter by language
      if (filters.language) {
        const hasLanguage = scholarship.requirements.requiredLanguages.some(
          lang => lang.name.toLowerCase() === filters.language?.toLowerCase()
        );
        if (!hasLanguage) return false;
      }

      // Filter by deadline
      if (filters.maxDeadline) {
        const deadline = new Date(scholarship.deadlines.applicationDeadline);
        const maxDate = new Date(filters.maxDeadline);
        if (deadline > maxDate) return false;
      }

      return true;
    });
  }

  getCountries(): string[] {
    const countries = this.scholarships.map(s => s.country);
    return [...new Set(countries)].sort();
  }

  getUpcomingDeadlines(daysAhead: number = 30): Scholarship[] {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + daysAhead);

    return this.scholarships.filter(scholarship => {
      const deadline = new Date(scholarship.deadlines.applicationDeadline);
      return deadline >= today && deadline <= futureDate;
    }).sort((a, b) => {
      const dateA = new Date(a.deadlines.applicationDeadline);
      const dateB = new Date(b.deadlines.applicationDeadline);
      return dateA.getTime() - dateB.getTime();
    });
  }
}