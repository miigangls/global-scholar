import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { UserProfile, Favorite, Reminder } from '../models/scholarship.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private _storage: Storage | null = null;

  constructor(private storage: Storage) {}

  async init() {
    const storage = await this.storage.create();
    this._storage = storage;
  }

  // Profile methods
  async saveProfile(profile: UserProfile): Promise<void> {
    await this._storage?.set('userProfile', profile);
  }

  async getProfile(): Promise<UserProfile | null> {
    return await this._storage?.get('userProfile');
  }

  async updateProfile(profile: UserProfile): Promise<void> {
    profile.updatedAt = new Date().toISOString();
    await this._storage?.set('userProfile', profile);
  }

  async deleteProfile(): Promise<void> {
    await this._storage?.remove('userProfile');
  }

  // Favorites methods
  async saveFavorite(favorite: Favorite): Promise<void> {
    const favorites = await this.getFavorites();
    favorites.push(favorite);
    await this._storage?.set('favorites', favorites);
  }

  async getFavorites(): Promise<Favorite[]> {
    const favorites = await this._storage?.get('favorites');
    return favorites || [];
  }

  async removeFavorite(scholarshipId: string): Promise<void> {
    let favorites = await this.getFavorites();
    favorites = favorites.filter(f => f.scholarshipId !== scholarshipId);
    await this._storage?.set('favorites', favorites);
  }

  async isFavorite(scholarshipId: string): Promise<boolean> {
    const favorites = await this.getFavorites();
    return favorites.some(f => f.scholarshipId === scholarshipId);
  }

  // Reminders methods
  async saveReminder(reminder: Reminder): Promise<void> {
    const reminders = await this.getReminders();
    reminders.push(reminder);
    await this._storage?.set('reminders', reminders);
  }

  async getReminders(): Promise<Reminder[]> {
    const reminders = await this._storage?.get('reminders');
    return reminders || [];
  }

  async removeReminder(reminderId: string): Promise<void> {
    let reminders = await this.getReminders();
    reminders = reminders.filter(r => r.id !== reminderId);
    await this._storage?.set('reminders', reminders);
  }

  // General storage methods
  async set(key: string, value: any): Promise<void> {
    await this._storage?.set(key, value);
  }

  async get(key: string): Promise<any> {
    return await this._storage?.get(key);
  }

  async remove(key: string): Promise<void> {
    await this._storage?.remove(key);
  }

  async clear(): Promise<void> {
    await this._storage?.clear();
  }
}