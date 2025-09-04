import { Component, inject } from '@angular/core';
import { PropertyService } from '../_services/property.service';
import { Property } from '../_interfaces/property';
import { CardComponent } from '../_utils/property/card/card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule, CardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  private propertyService = inject(PropertyService);

  properties: Property[] = [];

  ngOnInit(): void {
    this.propertyService.getAllProperties().subscribe({
      next: (data: unknown) => {
        this.properties = data as Property[];
      },
      error: (err: any) => {
        console.error(err);
      }
    });
  };
}
