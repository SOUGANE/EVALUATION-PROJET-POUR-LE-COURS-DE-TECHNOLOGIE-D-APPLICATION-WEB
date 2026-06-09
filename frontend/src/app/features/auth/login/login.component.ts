import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../../core/services/auth.service';
import { RoleEnum } from '../../../core/models/utilisateur.model';

const ROLE_ROUTES: Record<RoleEnum, string> = {
  ADMIN:              '/admin/dashboard',
  ENSEIGNANT:         '/formateur/dashboard',
  ENSEIGNANT_ASSOCIE: '/formateur/dashboard',
  TUTEUR:             '/formateur/dashboard',
  ETUDIANT:           '/etudiant/dashboard',
  APPUI_INSERTION:    '/insertion/dashboard'
};

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    email:      ['', [Validators.required, Validators.email]],
    motDePasse: ['', [Validators.required, Validators.minLength(6)]]
  });

  loading = false;
  error = '';

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    const { email, motDePasse } = this.form.value;
    this.authService.login(email!, motDePasse!).subscribe({
      next: user => {
        this.loading = false;
        this.router.navigate([ROLE_ROUTES[user.role] ?? '/login']);
      },
      error: err => {
        this.loading = false;
        this.error = (err.error?.message as string) || 'Identifiants invalides';
      }
    });
  }
}
