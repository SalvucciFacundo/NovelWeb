import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-novel-pricing',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatRadioModule,
    MatSlideToggleModule
  ],
  templateUrl: './novel-pricing.component.html',
  styleUrls: ['./novel-pricing.component.scss']
})
export class NovelPricingComponent {
  pricingForm: FormGroup;

  subscriptionTiers = [
    {
      id: 'basic',
      name: 'Básico',
      price: 4.99,
      benefits: ['Acceso anticipado a capítulos', 'Sin anuncios'],
      color: 'blue'
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 9.99,
      benefits: ['Todo lo de Básico', 'Contenido exclusivo', 'Badge especial'],
      color: 'purple'
    },
    {
      id: 'vip',
      name: 'VIP',
      price: 19.99,
      benefits: ['Todo lo de Premium', 'Acceso al Discord privado', 'Menciones en capítulos'],
      color: 'gold'
    }
  ];

  constructor(private fb: FormBuilder) {
    this.pricingForm = this.fb.group({
      pricingModel: ['free', Validators.required],
      chapterPrice: [0.99],
      enableSubscriptions: [false]
    });
  }

  onSubmit() {
    if (this.pricingForm.valid) {
      console.log('Pricing settings:', this.pricingForm.value);
      // TODO: Save to backend
    }
  }

  get isPaidModel(): boolean {
    const model = this.pricingForm.get('pricingModel')?.value;
    return model !== 'free';
  }
}
