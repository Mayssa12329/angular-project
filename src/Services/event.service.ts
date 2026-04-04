import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Evt } from '../Modeles/Evt';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private apiUrl = 'http://localhost:3000/events';

  constructor(private http: HttpClient) {}

  getAllEvents(): Observable<Evt[]> {
    return this.http.get<Evt[]>('http://localhost:3000/events');
  }

  getEventById(id: number): Observable<Evt> {
    return this.http.get<Evt>(`${this.apiUrl}/${id}`);
  }

  addEvent(event: Omit<Evt, 'id'>): Observable<Evt> {
    return this.http.post<Evt>(this.apiUrl, event);
  }

  updateEvent(event: Evt): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${event.id}`, event);
  }

  deleteEvent(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}