import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PersonasService, Persona } from '../../services/personas';

@Component({
  selector: 'app-tabla-personas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './tabla-personas.html',
  styleUrls: ['./tabla-personas.css']
})
export class TablaPersonas {

  personas: Persona[];

  constructor(private personasService: PersonasService) {
    this.personas = this.personasService.getPersonas();
  }
}
