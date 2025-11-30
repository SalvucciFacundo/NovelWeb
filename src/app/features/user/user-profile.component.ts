import { Component, OnInit, inject, signal, effect } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  profileForm: FormGroup;
  isEditMode = signal(false);
  
  user = toSignal(this.authService.user$);
  userData = signal<any>(null);

  constructor() {
    this.profileForm = this.fb.group({
      displayName: ['', [Validators.required, Validators.minLength(3)]],
      bio: ['', [Validators.maxLength(200)]]
    });

    effect(() => {
      const currentUser = this.user();
      if (currentUser) {
        this.authService.getUserData(currentUser.uid).subscribe((data: any) => {
          this.userData.set(data);
          // Update form values only if not editing to avoid overwriting user input
          if (!this.isEditMode()) {
            this.profileForm.patchValue({
              displayName: data?.displayName || currentUser.displayName,
              bio: data?.bio || ''
            });
          }
        });
      }
    });
  }

  ngOnInit(): void {
    this.profileForm.disable();
  }

  toggleEditMode(): void {
    this.isEditMode.update(v => !v);
    if (this.isEditMode()) {
      this.profileForm.enable();
    } else {
      this.profileForm.disable();
      // Reset form to current data on cancel
      const currentUser = this.user();
      const data = this.userData();
      if (currentUser) {
        this.profileForm.patchValue({
          displayName: data?.displayName || currentUser.displayName,
          bio: data?.bio || ''
        });
      }
    }
  }

  async saveProfile() {
    if (this.profileForm.valid && this.userData()) {
      try {
        console.log('Saving profile:', this.profileForm.value);
        // TODO: Implement actual save to Firestore using authService
        this.toggleEditMode();
      } catch (error) {
        console.error('Error saving profile:', error);
      }
    }
  }

  triggerFileInput(): void {
    console.log('Upload avatar');
  }
}
