import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ProfileService } from '../../services/profile';
import { ScholarshipService } from '../../services/scholarship';
import { MatchingService } from '../../services/matching';
import { UserProfile, Scholarship } from '../../models/scholarship.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  standalone: true,
  imports: [CommonModule, IonicModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HomePage implements OnInit {
  profile: UserProfile | null = null;
  scholarships: Scholarship[] = [];
  recommendedScholarships: any[] = [];
  loading = true;

  constructor(
    private profileService: ProfileService,
    private scholarshipService: ScholarshipService,
    private matchingService: MatchingService,
    private router: Router
  ) {}

  async ngOnInit() {
    console.log('✅ HOME CARGÓ CORRECTAMENTE');
    
    try {
      // Cargar perfil
      this.profile = await this.profileService.loadProfile();
      console.log('📋 Perfil cargado:', this.profile);
      
      // Cargar becas
      await this.scholarshipService.loadScholarships();
      this.scholarships = this.scholarshipService.getAllScholarships();
      console.log('🎓 Becas cargadas:', this.scholarships.length);
      
      // Si hay perfil, calcular compatibilidad
      if (this.profile) {
        this.recommendedScholarships = this.scholarships.map(scholarship => {
          const compatibility = this.matchingService.calculateCompatibility(scholarship, this.profile!);
          return {
            scholarship,
            compatibility: compatibility.score,
            color: this.getCompatibilityColor(compatibility.score)
          };
        })
        .filter(item => item.compatibility >= 50) // Solo 50%+ compatibilidad
        .sort((a, b) => b.compatibility - a.compatibility) // Ordenar por compatibilidad
        .slice(0, 10); // Top 10
        
        console.log('⭐ Becas recomendadas:', this.recommendedScholarships.length);
      }
      
      this.loading = false;
    } catch (error) {
      console.error('❌ Error cargando datos:', error);
      this.loading = false;
    }
  }

  getCompatibilityColor(score: number): string {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  }

  viewScholarship(scholarshipId: string) {
  this.router.navigate(['/scholarship-detail', scholarshipId]);
}

  formatDeadline(deadline: string): string {
    const date = new Date(deadline);
    return date.toLocaleDateString('es-MX', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}