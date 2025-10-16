// src/app/swapi.models.ts

// Interface for a single Person object from the API
export interface Person {
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
  homeworld: string;
  films: string[];
  species: string[];
  vehicles: string[];
  starships: string[];
  created: string;
  edited: string;
  url: string;
}

// Interface for the list-response wrapper
export interface SwapiPeopleResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Person[];
}