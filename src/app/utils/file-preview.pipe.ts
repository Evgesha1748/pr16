import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filePreview',
  standalone: true
})
export class FilePreviewPipe implements PipeTransform {
  transform(file: File | null): string | null {
    if (!file) return null;
    
    // Проверяем, является ли файл изображением
    if (!file.type.startsWith('image/')) {
      return null;
    }
    
    // Создаем URL для предпросмотра
    return URL.createObjectURL(file);
  }
}