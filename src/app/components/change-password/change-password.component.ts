import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangePasswordData } from '../../models/user.model';

import { ButtonComponent } from '../ui/button/button.component';
import { CardComponent } from '../ui/card/card.component';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, CardComponent],
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent {
  loading = input(false);
  
  onSubmit = output<ChangePasswordData>();
  onCancel = output<void>();

  passwordData: ChangePasswordData = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  passwordStrength = signal(0);
  passwordErrors = signal<string[]>([]);
  showPassword = signal({
    current: false,
    new: false,
    confirm: false
  });

  validatePassword(): void {
    const errors: string[] = [];
    const password = this.passwordData.newPassword;
    let strength = 0;

    // Проверка длины
    if (password.length < 8) {
      errors.push('At least 8 characters');
    } else {
      strength += 25;
    }

    // Проверка сложности
    if (/[A-Z]/.test(password)) strength += 15;
    if (/[a-z]/.test(password)) strength += 15;
    if (/[0-9]/.test(password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;

    this.passwordStrength.set(Math.min(strength, 100));
    this.passwordErrors.set(errors);
  }

  getStrengthColor(): string {
    const strength = this.passwordStrength();
    if (strength < 40) return 'danger';
    if (strength < 70) return 'warning';
    return 'success';
  }

  getStrengthText(): string {
    const strength = this.passwordStrength();
    if (strength < 40) return 'Weak';
    if (strength < 70) return 'Medium';
    return 'Strong';
  }

  passwordsMatch(): boolean {
    return this.passwordData.newPassword === this.passwordData.confirmPassword;
  }

  hasUppercase(): boolean {
    return /[A-Z]/.test(this.passwordData.newPassword);
  }

  hasLowercase(): boolean {
    return /[a-z]/.test(this.passwordData.newPassword);
  }

  hasNumber(): boolean {
    return /[0-9]/.test(this.passwordData.newPassword);
  }

  hasSpecialChar(): boolean {
    return /[^A-Za-z0-9]/.test(this.passwordData.newPassword);
  }

  canSubmit(): boolean {
    return !!this.passwordData.currentPassword &&
           !!this.passwordData.newPassword &&
           this.passwordsMatch() &&
           this.passwordData.newPassword.length >= 8;
  }

  handleSubmit(): void {
    if (this.canSubmit()) {
      this.onSubmit.emit({ ...this.passwordData });
    }
  }

  togglePassword(field: 'current' | 'new' | 'confirm'): void {
    this.showPassword.set({
      ...this.showPassword(),
      [field]: !this.showPassword()[field]
    });
  }

  resetForm(): void {
    this.passwordData = {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    };
    this.passwordStrength.set(0);
    this.passwordErrors.set([]);
  }
}