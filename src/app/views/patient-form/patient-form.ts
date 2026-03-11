import { Component, inject, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-patient-form',
  imports: [ReactiveFormsModule],
  templateUrl: './patient-form.html',
  styleUrl: './patient-form.css',
})
export class PatientForm {
  private fb = inject(FormBuilder);

  dataUser: any;
  flag: boolean = false;

  postForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    numberDocument: ['', [Validators.required, Validators.minLength(5)]],
    birthDate: [Date, Validators.required],
    email: ['', Validators.email],
    typeDocument: ['', Validators.required],
  })

//funcion para el envio de datos
  public enviarDatos() {
    if (this.postForm.value.firstName !== '' &&
      this.postForm.value.lastName !== '' &&
      this.postForm.value.birthDate !== null &&
      this.postForm.value.email !== '' &&
      this.postForm.value.numberDocument !== ''
    ) {

      this.successAlert();
      this.flag = true;
      this.dataUser = { ...this.postForm.value }
      this.postForm.reset()
    } else {
      this.wrongAlert();
    }
  }

  //alertas dependiendo del envio 
  public successAlert() {
    Swal.fire({
      title: "Se ha enviado con exito",
      text: "Cerrar",
      icon: "success"
    });
  }

  public wrongAlert() {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Debe diligenciar todos los campos"
    });
  }
}
