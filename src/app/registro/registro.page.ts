import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { personOutline, mailOutline, schoolOutline, calendarOutline, saveOutline, clipboardOutline, checkmarkCircleOutline } from 'ionicons/icons';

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
    'Ingenieria en Software',
    'Ingenieria en Sistemas',
    'Medicina',
    'Derecho',
    'Administracion de Empresas',
    'Contabilidad',
    'Psicologia',
    'Arquitectura'
  ];

  constructor(private fb: FormBuilder) {
    addIcons({
      'person-outline': personOutline,
      'mail-outline': mailOutline,
      'school-outline': schoolOutline,
      'calendar-outline': calendarOutline,
      'save-outline': saveOutline,
      'clipboard-outline': clipboardOutline,
      'checkmark-circle-outline': checkmarkCircleOutline
    });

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
  console.log('BOTON PRESIONADO - metodo ejecutado');
  console.log('Formulario valido:', this.formulario.valid);
  console.log('Errores:', this.formulario.errors);
  console.log('Valor:', this.formulario.value);
  
  if (this.formulario.valid) {
    const datos = this.formulario.value;
    
    console.log('=== ESTUDIANTE REGISTRADO ===');
    console.log('Nombre:', datos.nombreCompleto);
    console.log('Correo:', datos.correo);
    console.log('Carrera:', datos.carrera);
    console.log('Semestre:', datos.semestre);
    console.log('=============================');
    
    this.formulario.reset();
  } else {
    console.log('FORMULARIO INVALIDO - revisa los campos');
  }
}
}