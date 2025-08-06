import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // For routerLink in the template

@Component({
  selector: 'app-caravan',
  standalone: true, // Declare as standalone
  imports: [RouterLink], // If you use routerLink in caravan.component.html
  templateUrl: './caravan.html',
  styleUrls: ['./caravan.css']
})
export class CaravanComponent {
  // Your logic for the caravan page if any
}
