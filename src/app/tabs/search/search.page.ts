import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ScholarshipService } from '../../services/scholarship';
import { MatchingService } from '../../services/matching';
import { ProfileService } from '../../services/profile';
import { Scholarship, UserProfile } from '../../models/scholarship.model';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SearchPage implements OnInit {
  allScholarships: Scholarship[] = [];
  filteredScholarships: any[] = [];
  profile: UserProfile | null = null;
  
  searchTerm: string = '';
  selectedCountry: string = 'all';
  countries: string[] = [];
  
  loading = true;

  constructor(
    private scholarshipService: ScholarshipService,
    private matchingService: MatchingService,
    private profileService: ProfileService,
    private router: Router
  ) {}

  async ngOnInit() {
    try {
      // Cargar perfil
      this.profile = await this.profileService.loadProfile();
      
      // Cargar becas
      await this.scholarshipService.loadScholarships();
      this.allScholarships = this.scholarshipService.getAllScholarships();
      
      // Obtener lista de países únicos
      this.countries = [...new Set(this.allScholarships.map(s => s.country))].sort();
      
      // Mostrar todas las becas con compatibilidad
      this.applyFilters();
      
      this.loading = false;
      console.log('🔍 Search cargado:', this.allScholarships.length, 'becas');
    } catch (error) {
      console.error('Error en Search:', error);
      this.loading = false;
    }
  }

  applyFilters() {
    let filtered = [...this.allScholarships];
    
    // Filtro por texto (nombre, institución, país)
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(s => 
        s.name.toLowerCase().includes(term) ||
        s.institution.toLowerCase().includes(term) ||
        s.country.toLowerCase().includes(term) ||
        s.description.toLowerCase().includes(term)
      );
    }
    
    // Filtro por país
    if (this.selectedCountry !== 'all') {
      filtered = filtered.filter(s => s.country === this.selectedCountry);
    }
    
    // Calcular compatibilidad y ordenar
    this.filteredScholarships = filtered.map(scholarship => {
      let compatibility = 0;
      let color = 'medium';
      
      if (this.profile) {
        const result = this.matchingService.calculateCompatibility(scholarship, this.profile);
        compatibility = result.score;
        color = this.getCompatibilityColor(compatibility);
      }
      
      return {
        scholarship,
        compatibility,
        color
      };
    }).sort((a, b) => b.compatibility - a.compatibility); // Ordenar por compatibilidad
  }

  onSearchChange(event: any) {
    this.searchTerm = event.detail.value || '';
    this.applyFilters();
  }

  onCountryChange(event: any) {
    this.selectedCountry = event.detail.value;
    this.applyFilters();
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedCountry = 'all';
    this.applyFilters();
  }

  getCompatibilityColor(score: number): string {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'medium';
  }

  viewScholarship(scholarshipId: string) {
    this.router.navigate(['/scholarship-detail', scholarshipId]);
  }

  formatDeadline(deadline: string): string {
    const date = new Date(deadline);
    return date.toLocaleDateString('es-MX', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}