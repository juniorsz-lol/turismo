import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

// Componentes
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { ServicesHighlightComponent } from './components/services-highlight/services-highlight.component';
import { BusinessSectionComponent } from './components/business-section/business-section.component';
import { ServicesComponent } from './components/services/services.component';
import { ProductsComponent } from './components/products/products.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { ParticleBackgroundComponent } from './components/particle-background/particle-background.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    ServicesHighlightComponent,
    BusinessSectionComponent, // ✅ ahora sí existe
    ServicesComponent,
    ProductsComponent,
    ContactComponent,
    FooterComponent,
    ParticleBackgroundComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  title = 'VAIXS';

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {

      this.router.events
        .pipe(filter(event => event instanceof NavigationEnd))
        .subscribe(() => {

          document.querySelectorAll('a[href^="#"]').forEach(anchor => {

            anchor.addEventListener('click', (e: Event) => {
              e.preventDefault();

              const href = anchor.getAttribute('href');

              if (href && href !== '#') {
                const target = document.querySelector(href);

                if (target) {
                  target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                  });
                }
              }
            });

          });

        });

    }
  }
}