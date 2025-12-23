import { Component, input, output, ElementRef, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ButtonComponent } from '../ui/button/button.component';
import { CardComponent } from '../ui/card/card.component';

@Component({
  selector: 'app-upload-avatar',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CardComponent],
  templateUrl: './upload-avatar.component.html',
  styleUrls: ['./upload-avatar.component.scss']
})
export class UploadAvatarComponent {
  currentAvatar = input.required<string>();
  loading = input(false);
  
  onUpload = output<File>();
  onCancel = output<void>();

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  selectedFile = signal<File | null>(null);
  previewUrl = signal<string | null>(null);
  uploadProgress = signal(0);
  isUploading = signal(false);
  errorMessage = signal('');
  isDragging = signal(false);

  validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  maxSize = 5 * 1024 * 1024; // 5MB

  triggerFileSelect(): void {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.processFile(input.files[0]);
    }
  }

  processFile(file: File): void {
    // Валидация типа файла
    if (!this.validTypes.includes(file.type)) {
      this.errorMessage.set('Invalid file type. Please select an image (JPEG, PNG, GIF, WebP)');
      return;
    }
    
    // Валидация размера файла
    if (file.size > this.maxSize) {
      this.errorMessage.set(`File too large. Maximum size is ${this.maxSize / 1024 / 1024}MB`);
      return;
    }
    
    this.errorMessage.set('');
    this.selectedFile.set(file);
    
    // Создаем preview
    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewUrl.set(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(true);
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);
    
    if (event.dataTransfer?.files.length) {
      const file = event.dataTransfer.files[0];
      this.processFile(file);
    }
  }

  simulateUpload(): void {
    if (!this.selectedFile()) return;
    
    this.isUploading.set(true);
    this.uploadProgress.set(0);
    
    // Имитация прогресса загрузки
    const interval = setInterval(() => {
      const progress = this.uploadProgress();
      if (progress < 90) {
        this.uploadProgress.set(progress + 10);
      } else {
        clearInterval(interval);
        // Имитация завершения загрузки
        setTimeout(() => {
          this.onUpload.emit(this.selectedFile()!);
          this.isUploading.set(false);
          this.uploadProgress.set(100);
        }, 500);
      }
    }, 200);
  }

  removeFile(): void {
    this.selectedFile.set(null);
    this.previewUrl.set(null);
    this.uploadProgress.set(0);
    this.errorMessage.set('');
    this.fileInput.nativeElement.value = '';
  }

  canUpload(): boolean {
    return !!this.selectedFile() && !this.isUploading() && !this.errorMessage();
  }

  getFileInfo(): { name: string; size: string; type: string } | null {
    const file = this.selectedFile();
    if (!file) return null;
    
    return {
      name: file.name,
      size: this.formatFileSize(file.size),
      type: file.type.split('/')[1].toUpperCase()
    };
  }

  private formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}