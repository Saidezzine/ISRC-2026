import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, forkJoin, map } from 'rxjs';
import { API_URL, STATIC_MODE } from './config';
import {
  CallForPapers,
  Conference,
  Contacts,
  DatesResponse,
  NewsItem,
  Organization,
  Phase,
  Policy,
  Program,
  Status,
} from './models';
import { computeStatus } from './shared/status';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);

  /** Static build: /data/<name>.json   ·   Local development: Express API */
  private get<T>(name: string): Observable<T> {
    return this.http.get<T>(STATIC_MODE ? `data/${name}.json` : `${API_URL}/${name}`);
  }

  conference() {
    return this.get<Conference>('conference');
  }
  status(): Observable<Status> {
    if (!STATIC_MODE) return this.http.get<Status>(`${API_URL}/status`);
    return forkJoin({
      phases: this.get<Phase[]>('phases'),
      dates: this.get<DatesResponse>('dates'),
      program: this.get<Program>('program'),
    }).pipe(map(({ phases, dates, program }) => computeStatus(phases, dates.items, program.published)));
  }
  news() {
    return this.get<NewsItem[]>('news');
  }
  dates() {
    return this.get<DatesResponse>('dates');
  }
  callForPapers() {
    return this.get<CallForPapers>('call-for-papers');
  }
  program() {
    return this.get<Program>('program');
  }
  organization() {
    return this.get<Organization>('organization');
  }
  policies() {
    return this.get<Policy[]>('policies');
  }
  contacts() {
    return this.get<Contacts>('contacts');
  }
  sendContact(payload: { name: string; email: string; message: string }) {
    return this.http.post<{ ok: boolean }>(`${API_URL}/contact`, payload);
  }
}
