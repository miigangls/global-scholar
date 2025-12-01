import { Injectable } from '@angular/core';
import { StorageService } from './storage';
import { Favorite } from '../models/scholarship.model';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  private readonly FAVORITES_KEY = 'favorites';

  constructor(private storageService: StorageService) {}

  async addFavorite(scholarshipId: string): Promise<void> {
    const favorites = await this.getFavorites();
    
    if (favorites.some(f => f.scholarshipId === scholarshipId)) {
      return;
    }

    const favorite: Favorite = {
      scholarshipId,
      userId: 'current-user',
      addedAt: new Date().toISOString()
    };

    favorites.push(favorite);
    await this.storageService.set(this.FAVORITES_KEY, favorites);
  }

  async removeFavorite(scholarshipId: string): Promise<void> {
    let favorites = await this.getFavorites();
    favorites = favorites.filter(f => f.scholarshipId !== scholarshipId);
    await this.storageService.set(this.FAVORITES_KEY, favorites);
  }

  async getFavorites(): Promise<Favorite[]> {
    const favorites = await this.storageService.get(this.FAVORITES_KEY);
    return favorites || [];
  }

  async isFavorite(scholarshipId: string): Promise<boolean> {
    const favorites = await this.getFavorites();
    return favorites.some(f => f.scholarshipId === scholarshipId);
  }

  async getFavoriteIds(): Promise<string[]> {
    const favorites = await this.getFavorites();
    return favorites.map(f => f.scholarshipId);
  }

  async clearFavorites(): Promise<void> {
    await this.storageService.remove(this.FAVORITES_KEY);
  }
}