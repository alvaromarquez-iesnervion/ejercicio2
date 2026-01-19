import { Injectable } from '@angular/core';

export interface Persona {
  nombre: string;
  apellidos: string;
  edad: number;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class PersonasService {

  private personas: Persona[] = [
    { nombre: 'Juan', apellidos: 'Pérez', edad: 30, email: 'juan@email.com' }
  ];

  getPersonas(): Persona[] {
    return this.personas;
  }

  addPersona(persona: Persona): void {
    this.personas.push(persona);
  }
}
