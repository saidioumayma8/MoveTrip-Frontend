import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { Caravane } from './caravane/caravane';
import { CaravanDetail } from './caravan-detail/caravan-detail';
import { AddCaravaneComponent } from './admin/add-caravane/add-caravane';
import { Dashboard } from './admin/dashboard/dashboard';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';

export const routes: Routes = [
  // Public Routes
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'caravan-List', component: Caravane },
  { path: 'caravan-detail/:id', component: CaravanDetail },

  // Login and register
  { path: 'Login', component: LoginComponent },
  { path: 'Register', component: RegisterComponent },

  // Admin Routes (using Dashboard as the main entry point)
  { path: 'admin', component: Dashboard },
  { path: 'add-caravan', component: AddCaravaneComponent },

  // Wildcard route
  { path: '**', redirectTo: '' }
];
