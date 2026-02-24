import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimatedLogoComponent } from '../animated-logo/animated-logo.component';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
  standalone: true,
  imports: [CommonModule, AnimatedLogoComponent]
})
export class HeroComponent {}