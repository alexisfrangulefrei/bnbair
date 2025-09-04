import { Component, inject } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Property } from '../_interfaces/property';
import { PropertyService } from '../_services/property.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-property',
  imports: [CommonModule],
  templateUrl: './property.component.html',
  styleUrl: './property.component.css'
})
export class PropertyComponent {
  private activated = inject(ActivatedRoute);
  private propertyService = inject(PropertyService);

  constructor(private router: Router) { }

  property: Property = {
    id: '',
    title: '',
    cover: '',
    pictures: [],
    description: '',
    host: {
      name: '',
      picture: '',
    },
    rating: '',
    location: '',
    equipments: [],
    tags: [],
  };

  currentIndex: number = 0;

  nextImage(): void {
    if (!this.property.pictures || this.property.pictures.length === 0) return;
    this.currentIndex = (this.currentIndex + 1) % this.property.pictures.length;
  }

  prevImage(): void {
    if (!this.property.pictures || this.property.pictures.length === 0) return;
    this.currentIndex = (this.currentIndex - 1 + this.property.pictures.length) % this.property.pictures.length;
  }

  ngOnInit(): void {
    this.activated.params.subscribe({
      next: (param: Params) => {
        const id = param['id'];
        this.propertyService.getProperty(id).subscribe({
          next: (data: unknown) => {
            this.property = data as Property;
            this.currentIndex = 0;
          },
          error: (err: any) => {
            console.error(err);
            this.router.navigate(['error']);
          }
        });
      },
      error: (err: any) => {
        console.error('Error retrieving route params', err);
        this.router.navigate(['error']);
      }
    });
  };
}
