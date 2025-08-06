import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { CaravanComponent } from './caravan/caravan';
// Import other components you'll create for other routes like Destination, Gallery, News, Login, etc.

export const routes: Routes = [
  { path: '', component: HomeComponent },       // Loads HomeComponent for the root URL (e.g., http://localhost:4200/)
  { path: 'home', component: HomeComponent },   // Optional: Loads HomeComponent for /home
  { path: 'caravan', component: CaravanComponent }, // Loads CaravanComponent for /caravan
  // { path: 'destination', component: DestinationComponent }, // Add other routes as you create them
  // { path: 'gallery', component: GalleryComponent },
  // { path: 'news', component: NewsComponent },
  // { path: 'login', component: LoginComponent },
  // { path: 'single-destination', component: SingleDestinationComponent },
  // { path: 'caravan-detail', component: CaravanDetailComponent },
  { path: '**', redirectTo: '' } // Redirect to home for any undefined routes
];
