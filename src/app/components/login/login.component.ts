// src/app/components/login/login.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-sm mx-auto border rounded p-4 mt-4">
      <h2 class="text-lg font-semibold mb-4 text-center">Ingreso</h2>

      <form [formGroup]="form" (ngSubmit)="ingresar()">
        <label class="block text-sm mb-1">Usuario</label>
        <input
          type="text"
          class="border rounded w-full mb-3 px-2 py-1"
          formControlName="username"
        />

        <label class="block text-sm mb-1">Clave</label>
        <input
          type="password"
          class="border rounded w-full mb-4 px-2 py-1"
          formControlName="password"
        />

        <button
          class="bg-blue-600 text-white px-4 py-1 rounded w-full"
          [disabled]="form.invalid"
        >
          Ingresar
        </button>

        <p *ngIf="error" class="text-red-600 text-xs mt-2">
          {{ error }}
        </p>
      </form>
    </div>
  `,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  error = '';

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  ingresar() {
    this.error = '';
    const { username, password } = this.form.value;

    const ok = this.auth.login(username!, password!);
    if (ok) {
      this.router.navigate(['/ordenes']);
    } else {
      this.error = 'Usuario o clave incorrectos';
    }
  }
}
