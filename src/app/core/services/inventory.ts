import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Property, Room, RoomType } from '../models';

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private BASE = '';
  constructor(private http: HttpClient) {}

  getProperties(): Observable<Property[]> { return this.http.get<Property[]>(`${this.BASE}/properties/all`); }
  addProperty(p: Property): Observable<Property> { return this.http.post<Property>(`${this.BASE}/properties/add`, p); }
  getProperty(id: number): Observable<Property> { return this.http.get<Property>(`${this.BASE}/properties/${id}`); }
  deleteProperty(id: number): Observable<any> { return this.http.delete(`${this.BASE}/properties/${id}`); }

  getRoomTypes(): Observable<RoomType[]> { return this.http.get<RoomType[]>(`${this.BASE}/roomtypes/all`); }
  addRoomType(rt: RoomType): Observable<RoomType> { return this.http.post<RoomType>(`${this.BASE}/roomtypes/add`, rt); }
  deleteRoomType(id: number): Observable<any> { return this.http.delete(`${this.BASE}/roomtypes/${id}`); }

  getRooms(): Observable<Room[]> { return this.http.get<Room[]>(`${this.BASE}/rooms/all`); }
  addRoom(r: Room): Observable<Room> { return this.http.post<Room>(`${this.BASE}/rooms/add`, r); }
  getRoom(id: number): Observable<Room> { return this.http.get<Room>(`${this.BASE}/rooms/${id}`); }
  deleteRoom(id: number): Observable<any> { return this.http.delete(`${this.BASE}/rooms/${id}`); }
}
