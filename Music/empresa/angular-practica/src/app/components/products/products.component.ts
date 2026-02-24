import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true, // ✅ Angular Standalone
  imports: [CommonModule], // ✅ Necesario si usas *ngFor o *ngIf
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {

  clients = [
    'TECHOPLUS', 'JODE', 'MEDICAS', 'CARANAVI',
    'FERRERIA', 'SPORT & FITNESS', 'GOBIERNO MUNICIPAL'
  ];

  torneoUseCases = [
    'Asociaciones',
    'Torneos municipales',
    'Torneos relámpagos',
    'Campeonatos de Barrios'
  ];
  
  eventoFeatures = [
    'Centraliza toda la gestión',
    'Control en tiempo real',
    'Reportes claros y rápidos',
    'Se adapta a cualquier evento'
  ];

  ventasFeatures = [
    'Control total de ventas',
    'Reduce errores y pérdidas',
    'Gestiona clientes',
    'Reportes claros',
    'Escalable y adaptable'
  ];

  stats = [
    { value: '25', label: 'Total Eventos' },
    { value: '1,230', label: 'Usuarios Registrados' },
    { value: '4,750', label: 'Entradas Vendidas' },
    { value: '$85.3k', label: 'Ingresos Totales' }
  ];

  chartBars = [60, 85, 110, 95, 130, 145, 120];

}