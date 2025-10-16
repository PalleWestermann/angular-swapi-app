import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { SwapiService } from '../swapi.service';
import { SwapiPeopleResponse, Person } from '../swapi.models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-people-list',
  imports: [CommonModule, AsyncPipe],
  templateUrl: './people-list.component.html',
  styleUrl: './people-list.component.css'
})
export class PeopleListComponent {
  private swapiService = inject(SwapiService);

  // The key best practice: store the data as an Observable,
  // not by subscribing manually in the component.

  peopleResponse$: Observable<SwapiPeopleResponse> = this.swapiService.getPeople();
  // Error handling (advanced): For a production app, you'd chain 'pipe(catchError(...))'
  // onto the Observable in the service or here.

}
