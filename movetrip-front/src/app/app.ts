// In your app.component.ts file

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar';
import { SidebarComponent } from './sidebar/sidebar';
import { Caravane} from './caravane/caravane';
import { Footer } from './footer/footer';
import {RegisterComponent} from './register/register';
import {CommonModule} from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, SidebarComponent, Footer, RegisterComponent, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  showRegisterModal = false;
  title = 'movetrip-front';
  isSidebarOpen: boolean = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar() {
    this.isSidebarOpen = false;
  }

  // Add this method to handle the event from the RegisterComponent
  onRegistrationSuccess() {
    this.showRegisterModal = false;
    // You can add more logic here, such as redirecting the user
    // this.router.navigate(['/login']); // Note: you'd need to inject the Router for this
  }
}
