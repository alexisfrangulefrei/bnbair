import { Component, input } from '@angular/core';
import { Property } from '../../../_interfaces/property';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-property-card',
  imports: [RouterModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
  property = input<Property>(); 
}
