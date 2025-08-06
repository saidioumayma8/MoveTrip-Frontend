import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink } from '@angular/router'; // Import RouterLink for routerLink directives

@Component({
  selector: 'app-navbar',
  standalone: true, // Declare as standalone
  imports: [RouterLink], // RouterLink is used in the template
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {
  @Output() toggleSidebarRequested = new EventEmitter<void>();
  @Output() openLoginModalRequested = new EventEmitter<void>(); // Even if not used now, it's good practice

  toggleSidebar() {
    this.toggleSidebarRequested.emit();
  }

  openLogin() {
    // You'd handle navigation to login page here, e.g., using Router service.
    // For now, it just logs.
    console.log('Login button clicked from Navbar!');
  }
}
