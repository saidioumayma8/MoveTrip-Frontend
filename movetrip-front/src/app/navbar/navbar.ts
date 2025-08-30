import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // Import CommonModule
import {AuthModalComponent} from '../auth-modal/auth-modal';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, AuthModalComponent, CommonModule], // Add CommonModule here
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {
  isAuthModalVisible = false;

  openAuthModal() {
    this.isAuthModalVisible = true;
  }

  closeAuthModal() {
    this.isAuthModalVisible = false;
  }
  @Output() toggleSidebarRequested = new EventEmitter<void>();
  @Output() openLoginModalRequested = new EventEmitter<void>();

  toggleSidebar() {
    this.toggleSidebarRequested.emit();
  }

  openLogin() {
    console.log('Login button clicked from Navbar!');
  }
}
