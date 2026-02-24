import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { AnimatedLogoComponent } from '../animated-logo/animated-logo.component'; // ← ELIMINAR

@Component({
  selector: 'app-business-section',
  templateUrl: './business-section.component.html',
  styleUrls: ['./business-section.component.css'],
  standalone: true,
  imports: [CommonModule] // ← SOLO CommonModule
})
export class BusinessSectionComponent {
  features = [
    'Automatización de procesos',
    'Sistemas a medida',
    'Optimización continua',
    'Resultados medibles'
  ];
}