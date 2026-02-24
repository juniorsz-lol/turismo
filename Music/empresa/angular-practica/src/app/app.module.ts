import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';

// Importar componentes standalone
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { ServicesHighlightComponent } from './components/services-highlight/services-highlight.component';
import { BusinessSectionComponent } from './components/business-section/business-section.component';
import { ServicesComponent } from './components/services/services.component';
import { ProductsComponent } from './components/products/products.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { ParticleBackgroundComponent } from './components/particle-background/particle-background.component';

@NgModule({
  imports: [
    BrowserModule,
    NavbarComponent,          // ← Importar en lugar de declarar
    HeroComponent,
    ServicesHighlightComponent,
    BusinessSectionComponent,
    ServicesComponent,
    ProductsComponent,
    ContactComponent,
    FooterComponent,
    ParticleBackgroundComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }