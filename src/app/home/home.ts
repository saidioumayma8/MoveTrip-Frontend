import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // For routerLink in the template

@Component({
  selector: 'app-home',
  standalone: true, // Declare as standalone
  imports: [RouterLink], // If you use routerLink in home.component.html
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  // Your logic for the home page if any
}
