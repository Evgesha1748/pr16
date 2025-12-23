import { Component, input, output } from '@angular/core';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-view-profile',
  standalone: true,
  imports: [],
  templateUrl: './view-profile.html',
  styleUrls: ['./view-profile.scss'],
})
export class ViewProfile {
  user = input.required<User>();
  
  onEdit = output<void>();
  onChangePassword = output<void>();
  onUploadAvatar = output<void>();
}
