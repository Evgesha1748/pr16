import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { ViewProfile } from '../view-profile/view-profile';
import { EditProfile } from '../edit-profile/edit-profile';
import { ChangePasswordComponent } from '../change-password/change-password.component';
import { UploadAvatarComponent } from '../upload-avatar/upload-avatar.component';
import { User, ChangePasswordData } from '../../models/user.model';

type ProfileViewMode = 'view' | 'edit' | 'password' | 'avatar';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [
    CommonModule,
    ViewProfile,
    EditProfile,
    ChangePasswordComponent,
    UploadAvatarComponent
  ],
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent implements OnInit {
  constructor(private userService: UserService) {}
  
  // Состояния
  viewMode = signal<ProfileViewMode>('view');
  isLoading = signal(false);
  error = signal<string | null>(null);
  
  // Данные
  user = this.userService.user;
  
  ngOnInit(): void {
    this.loadUserData();
  }
  
  // Загрузка данных
  loadUserData(): void {
    this.isLoading.set(true);
    this.error.set(null);
    
    // Имитация загрузки
    setTimeout(() => {
      this.isLoading.set(false);
    }, 500);
  }
  
  // Переключение режимов
  switchToView(): void {
    this.viewMode.set('view');
    this.error.set(null);
  }
  
  switchToEdit(): void {
    this.viewMode.set('edit');
  }
  
  switchToPassword(): void {
    this.viewMode.set('password');
  }
  
  switchToAvatar(): void {
    this.viewMode.set('avatar');
  }
  
  // Обработчики событий
  handleSaveProfile(updatedData: Partial<User>): void {
    this.isLoading.set(true);
    
    setTimeout(() => {
      this.userService.updateUser(updatedData);
      this.isLoading.set(false);
      this.switchToView();
    }, 1000);
  }
  
  handleChangePassword(passwordData: ChangePasswordData): void {
    this.isLoading.set(true);
    
    this.userService.changePassword(passwordData)
      .then(() => {
        this.isLoading.set(false);
        this.switchToView();
        alert('Password changed successfully!');
      })
      .catch((err) => {
        this.error.set(err.message);
        this.isLoading.set(false);
      });
  }
  
  handleUploadAvatar(file: File): void {
    this.isLoading.set(true);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const avatarUrl = e.target?.result as string;
      
      setTimeout(() => {
        this.userService.updateAvatar(avatarUrl);
        this.isLoading.set(false);
        this.switchToView();
      }, 1000);
    };
    
    reader.readAsDataURL(file);
  }
  
  // Геттеры для шаблона
  get isViewMode(): boolean {
    return this.viewMode() === 'view';
  }
  
  get isEditMode(): boolean {
    return this.viewMode() === 'edit';
  }
  
  get isPasswordMode(): boolean {
    return this.viewMode() === 'password';
  }
  
  get isAvatarMode(): boolean {
    return this.viewMode() === 'avatar';
  }
}