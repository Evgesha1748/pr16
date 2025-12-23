import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'ghost';
type BadgeSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  styleUrls: ['./badge.component.scss']
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'primary';
  @Input() size: BadgeSize = 'md';
  @Input() rounded = false;
  @Input() icon?: string;
  
  get badgeClasses(): string {
    const classes = [
      'badge',
      `badge-${this.variant}`,
      `badge-${this.size}`,
    ];
    
    if (this.rounded) classes.push('badge-rounded');
    
    return classes.join(' ');
  }
}