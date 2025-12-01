import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ProfileService } from '../../services/profile';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: true,
  imports: [IonicModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SplashPage implements OnInit {
  constructor(
    private router: Router,
    private profileService: ProfileService
  ) {}

  async ngOnInit() {
    await new Promise(resolve => setTimeout(resolve, 2000));
    const hasProfile = await this.profileService.hasProfile();
    
    if (hasProfile) {
      this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
    } else {
      this.router.navigateByUrl('/profile-creation', { replaceUrl: true });
    }
  }
}