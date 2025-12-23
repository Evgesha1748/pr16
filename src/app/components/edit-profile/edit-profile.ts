import { Component, input, output } from '@angular/core';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [],
  templateUrl: './edit-profile.html',
  styleUrls: ['./edit-profile.scss'],
})
export class EditProfile {
  user = input.required<User>();
  loading = input(false);
  
  onSave = output<Partial<User>>();
  onCancel = output<void>();
}
