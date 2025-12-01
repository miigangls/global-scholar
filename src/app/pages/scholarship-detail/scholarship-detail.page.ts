import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ScholarshipService } from '../../services/scholarship';
import { MatchingService } from '../../services/matching';
import { ProfileService } from '../../services/profile';
import { FavoriteService } from '../../services/favorite.service';
import { Scholarship, UserProfile, CompatibilityResult } from '../../models/scholarship.model';

@Component({
  selector: 'app-scholarship-detail',
  templateUrl: './scholarship-detail.page.html',
  styleUrls: ['./scholarship-detail.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ScholarshipDetailPage implements OnInit {
  scholarship: Scholarship | null = null;
  profile: UserProfile | null = null;
  compatibility: CompatibilityResult | null = null;
  isFavorite = false;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private scholarshipService: ScholarshipService,
    private matchingService: MatchingService,
    private profileService: ProfileService,
    private favoriteService: FavoriteService
  ) {}

  async ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  
  if (!id) {
    this.router.navigate(['/tabs/home']);
    return;
  }

  try {
    // Cargar beca
    await this.scholarshipService.loadScholarships();
    const foundScholarship = this.scholarshipService.getScholarshipById(id);
    this.scholarship = foundScholarship || null;
    
    if (!this.scholarship) {
      console.error('Beca no encontrada');
      this.router.navigate(['/tabs/home']);
      return;
    }

    // Cargar perfil
    this.profile = await this.profileService.loadProfile();

    // Calcular compatibilidad
    if (this.profile && this.scholarship) {
      this.compatibility = this.matchingService.calculateCompatibility(this.scholarship, this.profile);
    }

    // Verificar si es favorita
    this.isFavorite = await this.favoriteService.isFavorite(id);

    this.loading = false;
  } catch (error) {
    console.error('Error cargando detalle:', error);
    this.loading = false;
  }
}

  getCompatibilityColor(): string {
    if (!this.compatibility) return 'medium';
    const score = this.compatibility.score;
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  }

  async toggleFavorite() {
    if (!this.scholarship) return;

    if (this.isFavorite) {
      await this.favoriteService.removeFavorite(this.scholarship.id);
    } else {
      await this.favoriteService.addFavorite(this.scholarship.id);
    }

    this.isFavorite = !this.isFavorite;
  }

  goBack() {
    this.router.navigate(['/tabs/home']);
  }

  openUrl(url: string) {
    window.open(url, '_blank');
  }

  formatDeadline(deadline: string): string {
    const date = new Date(deadline);
    return date.toLocaleDateString('es-MX', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }

  getRequirementIcon(met: boolean): string {
    return met ? 'checkmark-circle' : 'close-circle';
  }

  getRequirementColor(met: boolean): string {
    return met ? 'success' : 'danger';
  }
}