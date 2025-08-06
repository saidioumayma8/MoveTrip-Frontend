import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // Import RouterOutlet for routing
import { NgClass } from '@angular/common'; // Import NgClass for conditional classes

// Import your standalone components here
import { NavbarComponent } from './navbar/navbar';
import { SidebarComponent } from './sidebar/sidebar';
import { CaravanComponent} from './caravan/caravan';
import { Footer } from './footer/footer';
import {HomeComponent} from './home/home';
import {About} from './about/about';
// Assuming HeaderComponent is also a standalone component if you separated it
// import { HeaderComponent } from './header/header.component';


@Component({
  selector: 'app-root',
  standalone: true, // This declares it as a standalone component
  imports: [RouterOutlet, NavbarComponent, SidebarComponent, CaravanComponent, Footer, HomeComponent, About], // List all components used in app.component.html
  templateUrl: './app.html',
  styleUrls: ['./app.css'] // Or .scss
})
export class AppComponent {
  title = 'movetrip-front';
  isSidebarOpen: boolean = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar() {
    this.isSidebarOpen = false;
  }
}
