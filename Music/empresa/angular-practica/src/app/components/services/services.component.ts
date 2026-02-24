import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true, // ✅ Angular Standalone
  imports: [CommonModule], // ✅ Necesario si usas *ngFor o *ngIf
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {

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
    },
    { 
      icon: '🤖', 
      title: 'IA & Machine Learning', 
      description: 'Integramos inteligencia artificial y aprendizaje automático para automatizar y optimizar procesos.' 
    },
    { 
      icon: '🎨', 
      title: 'UI/UX Design', 
      description: 'Diseñamos interfaces intuitivas y atractivas centradas en la experiencia del usuario.' 
    },
    { 
      icon: '📊', 
      title: 'Consultoría Tech', 
      description: 'Asesoramos en arquitectura de software, transformación digital y mejores prácticas de desarrollo.' 
    }
  ];

}