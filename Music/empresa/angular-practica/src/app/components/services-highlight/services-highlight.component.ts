import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { AnimatedLogoComponent } from '../animated-logo/animated-logo.component'; // ← ELIMINAR esta línea

@Component({
  selector: 'app-services-highlight',
  standalone: true, 
  imports: [
    CommonModule // ← ELIMINAR AnimatedLogoComponent de aquí
  ],
  templateUrl: './services-highlight.component.html',
  styleUrls: ['./services-highlight.component.css']
})
export class ServicesHighlightComponent {

  services = [
    {
      icon: '💻',
      title: 'Desarrollo Web',
      description: 'Creamos sitios web modernos, responsivos y optimizados para SEO que convierten visitantes en clientes.'
    },
    {
      icon: '📱',
      title: 'Apps Móviles',
      description: 'Desarrollamos aplicaciones nativas y multiplataforma para iOS y Android con experiencias excepcionales.'
    },
    {
      icon: '☁️',
      title: 'Soluciones Cloud',
      description: 'Implementamos infraestructura en la nube escalable y segura con AWS, Azure y Google Cloud.'
    }
  ];

}