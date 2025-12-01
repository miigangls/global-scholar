import { Injectable } from '@angular/core';
import { Scholarship, UserProfile, CompatibilityResult, AlternativeScholarship } from '../models/scholarship.model';
import { ScholarshipService } from './scholarship';
import { ProfileService } from './profile';

@Injectable({
  providedIn: 'root'
})
export class MatchingService {

  constructor(
    private scholarshipService: ScholarshipService,
    private profileService: ProfileService
  ) {}

  calculateCompatibility(scholarship: Scholarship, profile: UserProfile): CompatibilityResult {
    let score = 0;
    const details = {
      educationLevel: false,
      gpa: false,
      studyArea: false,
      languages: false,
      age: false
    };
    const missingRequirements: string[] = [];

    // 1. Education Level (20%)
    if (scholarship.requirements.educationLevel.includes(profile.academicInfo.educationLevel)) {
      score += 20;
      details.educationLevel = true;
    } else {
      missingRequirements.push('Nivel educativo no coincide');
    }

    // 2. GPA (25%)
    const userGPA = this.profileService.convertGPA(
      profile.academicInfo.gpa,
      profile.academicInfo.gpaScale,
      scholarship.requirements.gpaScale
    );
    
    if (userGPA >= scholarship.requirements.minGPA) {
      score += 25;
      details.gpa = true;
    } else {
      missingRequirements.push(`Promedio mínimo requerido: ${scholarship.requirements.minGPA}`);
    }

    // 3. Study Area (25%)
    if (scholarship.requirements.studyAreas.includes(profile.academicInfo.studyArea)) {
      score += 25;
      details.studyArea = true;
    } else {
      missingRequirements.push('Área de estudio no coincide');
    }

    // 4. Languages (20%)
    const hasAllLanguages = scholarship.requirements.requiredLanguages.every(reqLang => {
      return profile.languages.some(userLang => {
        const langMatch = userLang.name.toLowerCase() === reqLang.name.toLowerCase();
        const levelMatch = this.compareLevels(userLang.level, reqLang.level);
        return langMatch && levelMatch;
      });
    });

    if (hasAllLanguages) {
      score += 20;
      details.languages = true;
    } else {
      const missingLangs = scholarship.requirements.requiredLanguages
        .filter(reqLang => !profile.languages.some(userLang => 
          userLang.name.toLowerCase() === reqLang.name.toLowerCase()
        ))
        .map(lang => `${lang.name} (${lang.level})`);
      
      if (missingLangs.length > 0) {
        missingRequirements.push(`Idiomas faltantes: ${missingLangs.join(', ')}`);
      }
    }

    // 5. Age (10%)
    if (scholarship.requirements.maxAge === null) {
      score += 10;
      details.age = true;
    } else {
      const userAge = this.profileService.calculateAge(profile.personalInfo.birthDate);
      if (userAge <= scholarship.requirements.maxAge) {
        score += 10;
        details.age = true;
      } else {
        missingRequirements.push(`Edad máxima: ${scholarship.requirements.maxAge} años`);
      }
    }

    return { score, details, missingRequirements };
  }

  findAlternatives(scholarship: Scholarship, profile: UserProfile, limit: number = 3): AlternativeScholarship[] {
    const allScholarships = this.scholarshipService.getAllScholarships();
    const alternatives: AlternativeScholarship[] = [];

    for (const candidate of allScholarships) {
      // Skip the same scholarship
      if (candidate.id === scholarship.id) continue;

      // Calculate compatibility
      const compatibility = this.calculateCompatibility(candidate, profile);
      
      // Only consider if highly compatible (>70%)
      if (compatibility.score < 70) continue;

      // Calculate similarity with original scholarship
      const similarity = this.calculateSimilarity(scholarship, candidate);
      
      // Only consider if similar enough (>0.5)
      if (similarity < 0.5) continue;

      // Generate reasons
      const reasons = this.generateSimilarityReasons(scholarship, candidate);

      alternatives.push({
        scholarship: candidate,
        compatibility: compatibility.score,
        similarity: similarity,
        reasons: reasons
      });
    }

    // Sort by compatibility first, then similarity
    alternatives.sort((a, b) => {
      if (b.compatibility !== a.compatibility) {
        return b.compatibility - a.compatibility;
      }
      return b.similarity - a.similarity;
    });

    return alternatives.slice(0, limit);
  }

  private calculateSimilarity(scholarship1: Scholarship, scholarship2: Scholarship): number {
    let similarity = 0;

    // Country (30%)
    if (scholarship1.country === scholarship2.country) {
      similarity += 0.3;
    }

    // Study Area (40%)
    const areaOverlap = scholarship1.requirements.studyAreas.filter(area => 
      scholarship2.requirements.studyAreas.includes(area)
    ).length;
    
    const totalAreas = new Set([
      ...scholarship1.requirements.studyAreas,
      ...scholarship2.requirements.studyAreas
    ]).size;

    similarity += (areaOverlap / totalAreas) * 0.4;

    // Benefits (30%)
    const benefits1Types = scholarship1.benefits.map(b => b.type);
    const benefits2Types = scholarship2.benefits.map(b => b.type);
    const benefitsOverlap = benefits1Types.filter(type => 
      benefits2Types.includes(type)
    ).length;

    const totalBenefits = new Set([...benefits1Types, ...benefits2Types]).size;
    similarity += (benefitsOverlap / totalBenefits) * 0.3;

    return similarity;
  }

  private generateSimilarityReasons(original: Scholarship, alternative: Scholarship): string[] {
    const reasons: string[] = [];

    if (original.country === alternative.country) {
      reasons.push(`Mismo país: ${original.country}`);
    }

    const sharedAreas = original.requirements.studyAreas.filter(area => 
      alternative.requirements.studyAreas.includes(area)
    );
    
    if (sharedAreas.length > 0) {
      reasons.push(`Área de estudio compatible: ${sharedAreas.join(', ')}`);
    }

    const sharedBenefits = original.benefits.filter(b1 => 
      alternative.benefits.some(b2 => b2.type === b1.type)
    );

    if (sharedBenefits.length >= 3) {
      reasons.push('Beneficios similares');
    }

    // Differences that make it accessible
    if (original.requirements.maxAge && !alternative.requirements.maxAge) {
      reasons.push('Sin límite de edad');
    }

    if (original.requirements.minGPA > alternative.requirements.minGPA) {
      reasons.push(`Promedio más accesible: ${alternative.requirements.minGPA}`);
    }

    return reasons;
  }

  private compareLevels(userLevel: string, requiredLevel: string): boolean {
    const levels = ['basic', 'intermediate', 'advanced', 'native'];
    const userIndex = levels.indexOf(userLevel);
    const requiredIndex = levels.indexOf(requiredLevel);
    return userIndex >= requiredIndex;
  }

  getCompatibilityColor(score: number): string {
    if (score >= 70) return 'success';
    if (score >= 40) return 'warning';
    return 'danger';
  }

  getCompatibilityText(score: number): string {
    if (score >= 70) return '¡Cumples los requisitos principales!';
    if (score >= 40) return 'Cumples algunos requisitos';
    return 'No cumples los requisitos mínimos';
  }
}