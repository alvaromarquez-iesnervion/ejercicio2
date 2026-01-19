import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PersonasService, Persona } from '../../services/personas';

@Component({
  selector: 'app-formulario-persona',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario-persona.html',
  styleUrls: ['./formulario-persona.css']
})
export class FormularioPersona implements OnInit {

  formulario!: FormGroup;

  constructor(
    private personasService: PersonasService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formulario = new FormGroup({
      nombre: new FormControl('', Validators.required),
      apellidos: new FormControl('', Validators.required),
      edad: new FormControl('', [
        Validators.required,
        Validators.min(0),
        Validators.max(120)
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.email
      ])
    });
  }

  saludar(): void {
    if (this.formulario.valid) {
      const persona: Persona = this.formulario.value;
      this.personasService.addPersona(persona);
      alert('Hola ' + persona.nombre);
      this.router.navigate(['/tabla']);
    }
  }
}
