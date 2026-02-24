import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true, // ✅ Angular Standalone
  imports: [FormsModule, CommonModule], // ✅ Necesario para ngModel, *ngIf, *ngFor
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  contactInfo = [
    { icon: '✉️', text: 'info@vaixs.net' },
    { icon: '📞', text: '+ (591) 68523589' },
    { icon: '📍', text: 'Cochabamba, Bolivia' }
  ];

  onSubmit(form: any): void {
    console.log('Form submitted:', form.value);
    form.reset();
  }

}