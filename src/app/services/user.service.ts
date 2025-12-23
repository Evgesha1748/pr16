import { Injectable, signal } from '@angular/core';
import { User, Address, UserPreferences, ChangePasswordData } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private userSignal = signal<User>(this.getInitialUser());
  user = this.userSignal.asReadonly();

  updateUser(updatedData: Partial<User>): void {
    const currentUser = this.userSignal();
    this.userSignal.set({ ...currentUser, ...updatedData });
  }

  updateAddress(address: Address): void {
    const currentUser = this.userSignal();
    this.userSignal.set({
      ...currentUser,
      address: { ...address }
    });
  }

  updatePreferences(preferences: Partial<UserPreferences>): void {
    const currentUser = this.userSignal();
    this.userSignal.set({
      ...currentUser,
      preferences: { 
        ...currentUser.preferences!, 
        ...preferences 
      }
    });
  }

  changePassword(passwordData: ChangePasswordData): Promise<boolean> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (passwordData.newPassword === passwordData.confirmPassword) {
          resolve(true);
        } else {
          reject(new Error('Passwords do not match'));
        }
      }, 1000);
    });
  }

  updateAvatar(avatarUrl: string): void {
    const currentUser = this.userSignal();
    this.userSignal.set({
      ...currentUser,
      avatarUrl
    });
  }

  private getInitialUser(): User {
    return {
      id: 123456,
      username: 'copart_master',
      email: 'john.doe@copart.com',
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1 (555) 123-4567',
      role: 'Buyer',
      membershipLevel: 'Premium',
      isVerified: true,
      bidsPlaced: 47,
      joinDate: new Date('2022-03-15'),
      balance: 12500,
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      address: {
        street: '123 Auction St',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        country: 'USA'
      },
      preferences: {
        emailNotifications: true,
        smsNotifications: false,
        theme: 'light',
        language: 'en'
      }
    };
  }
}