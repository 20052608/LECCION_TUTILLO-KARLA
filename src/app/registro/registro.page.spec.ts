import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class RegistroPage {
  formulario: FormGroup;

  carreras: string[] = [
    'Ingeniería en Software',
    'Ingeniería en Sistemas',
    'Medicina',
    'Derecho',
    'Administración de Empresas',
    'Contabilidad',
    'Psicología',
    'Arquitectura'
  ];

  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group({
      nombreCompleto: ['', [Validators.required]],
      correo: ['', [Validators.required, Validators.email, this.validarCorreoInstitucional]],
      carrera: ['', [Validators.required]],
      semestre: ['', [Validators.required, Validators.min(1), Validators.max(10)]]
    });
  }

  validarCorreoInstitucional(control: any) {
    const correo = control.value;
    if (correo && !correo.endsWith('@universidad.edu.ec')) {
      return { correoInvalido: true };
    }
    return null;
  }

  registrar() {
    if (this.formulario.valid) {
      console.log('=== ESTUDIANTE REGISTRADO ===');
      console.log(this.formulario.value);
      console.log('===========================');
      this.formulario.reset();
    }
  }
}