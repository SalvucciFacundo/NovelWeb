import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-publish-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatChipsModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './publish-form.html',
  styleUrls: ['./publish-form.scss']
})
export class PublishFormComponent implements OnInit {
  publishForm: FormGroup;
  genres: string[] = [];
  coverPreview: string | null = null;

  constructor(private fb: FormBuilder) {
    this.publishForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      synopsis: ['', [Validators.required, Validators.minLength(20)]],
      coverUrl: ['']
    });
  }

  ngOnInit(): void {}

  addGenre(event: KeyboardEvent): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.trim();
    
    if ((event.key === 'Enter' || event.key === ',') && value && this.genres.length < 5) {
      event.preventDefault();
      this.genres.push(value);
      input.value = '';
    }
  }

  removeGenre(genre: string): void {
    const index = this.genres.indexOf(genre);
    if (index >= 0) {
      this.genres.splice(index, 1);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        this.coverPreview = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    if (this.publishForm.valid) {
      const formData = {
        ...this.publishForm.value,
        genres: this.genres,
        coverUrl: this.coverPreview
      };
      console.log('Publishing novel:', formData);
      // TODO: Call service to publish
    }
  }
}
