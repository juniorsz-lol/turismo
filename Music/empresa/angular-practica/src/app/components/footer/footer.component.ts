import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimatedLogoComponent } from '../animated-logo/animated-logo.component'; // ← Importar

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  standalone: true,
  imports: [CommonModule, AnimatedLogoComponent] // ← Agregar aquí
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  quickLinks = ['Inicio', 'Servicios', 'Productos', 'Contacto'];
  services = ['Desarrollo Web', 'Apps Móviles', 'Soluciones Cloud', 'IA & ML'];
  
  contactInfo = [
    { icon: '✉️', text: 'info@vaixs.net' },
    { icon: '📞', text: '+ (591) 68523589' },
    { icon: '📍', text: 'Cochabamba, Bolivia' }
  ];
}