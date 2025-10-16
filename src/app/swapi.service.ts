import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SwapiPeopleResponse } from './swapi.models';  // import the interface from your swapi.models.ts file.

@Injectable({
  providedIn: 'root' // Singleton service available throughout the app.
})
export class SwapiService {
  private http = inject(HttpClient);
  private baseUrl = 'https://swapi.dev/api';

  /**
   * * Fetches the first page of Star Wars people/characters.
   * @returns An Observable of the SwapiPeopleResponse interface
   */

  getPeople() : Observable<SwapiPeopleResponse> {
    const url = `${this.baseUrl}/people/`;
    // Specify the return type using the generic T<type> for type safety
    return this.http.get<SwapiPeopleResponse>(url);
  }
}
