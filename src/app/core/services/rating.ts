import { Injectable } from '@angular/core';
import { Rating } from '../models';

@Injectable({ providedIn: 'root' })
export class RatingService {
  private KEY = 'te_ratings';

  private load(): Rating[] {
    try { return JSON.parse(localStorage.getItem(this.KEY) || '[]'); } catch { return []; }
  }
  private save(ratings: Rating[]) { localStorage.setItem(this.KEY, JSON.stringify(ratings)); }

  getRatingsForRoom(roomId: number): Rating[] {
    return this.load().filter(r => r.roomId === roomId);
  }

  getAverageRating(roomId: number): number {
    const ratings = this.getRatingsForRoom(roomId);
    if (!ratings.length) return 0;
    return ratings.reduce((s, r) => s + r.stars, 0) / ratings.length;
  }

  addRating(rating: Omit<Rating, 'id' | 'date'>): Rating {
    const all = this.load();
    // Remove existing rating by same user for same room
    const filtered = all.filter(r => !(r.roomId === rating.roomId && r.userId === rating.userId));
    const newRating: Rating = { ...rating, id: Date.now().toString(), date: new Date().toLocaleDateString() };
    filtered.push(newRating);
    this.save(filtered);
    return newRating;
  }

  hasRated(roomId: number, userId: number): boolean {
    return this.load().some(r => r.roomId === roomId && r.userId === userId);
  }
}
