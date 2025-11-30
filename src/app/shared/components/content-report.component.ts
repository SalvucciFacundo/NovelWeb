import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';

@Component({
  selector: 'app-content-report',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatRadioModule
  ],
  templateUrl: './content-report.component.html',
  styleUrls: ['./content-report.component.scss']
})
export class ContentReportComponent {
  reportForm: FormGroup;
  submitted = false;

  reportReasons = [
    {
      value: 'spam',
      label: 'Spam o Publicidad',
      description: 'Contenido promocional no deseado',
      icon: 'fa-ban'
    },
    {
      value: 'plagiarism',
      label: 'Plagio',
      description: 'Contenido copiado sin autorización',
      icon: 'fa-copy'
    },
    {
      value: 'inappropriate',
      label: 'Contenido Inapropiado',
      description: 'Violencia, contenido adulto no marcado',
      icon: 'fa-triangle-exclamation'
    },
    {
      value: 'harassment',
      label: 'Acoso o Bullying',
      description: 'Comentarios ofensivos o intimidación',
      icon: 'fa-user-slash'
    },
    {
      value: 'misinformation',
      label: 'Información Falsa',
      description: 'Contenido engañoso o falso',
      icon: 'fa-circle-exclamation'
    },
    {
      value: 'copyright',
      label: 'Violación de Derechos de Autor',
      description: 'Uso no autorizado de material protegido',
      icon: 'fa-copyright'
    },
    {
      value: 'other',
      label: 'Otro',
      description: 'Otra razón no listada',
      icon: 'fa-ellipsis'
    }
  ];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ContentReportComponent>
  ) {
    this.reportForm = this.fb.group({
      reason: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(500)]]
    });
  }

  onSubmit() {
    if (this.reportForm.valid) {
      this.submitted = true;
      console.log('Report submitted:', this.reportForm.value);
      
      // TODO: Send to backend
      setTimeout(() => {
        this.dialogRef.close({ success: true, data: this.reportForm.value });
      }, 1500);
    } else {
      this.reportForm.markAllAsTouched();
    }
  }

  onCancel() {
    this.dialogRef.close({ success: false });
  }

  getSelectedReason() {
    const reasonValue = this.reportForm.get('reason')?.value;
    return this.reportReasons.find(r => r.value === reasonValue);
  }

  get characterCount(): number {
    return this.reportForm.get('description')?.value?.length || 0;
  }
}
