// login.component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http'; // Add HttpClientModule
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // Import Router

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule], // Add HttpClientModule
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  credentials = { username: '', password: '' };
  private readonly API_URL = 'http://localhost:8081/auth';

  @Output() loginSuccess = new EventEmitter<void>();

  // Inject the Router
  constructor(private http: HttpClient, private router: Router) { }

  onLogin(): void {
    // Correctly send the username and password
    this.http.post(this.API_URL + '/generateToken', this.credentials, { responseType: 'text' }).subscribe(
      (token: string) => {
        // The response is the token itself (a string), not an object
        if (token) {
          console.log(token);
          localStorage.setItem('jwtToken', token);
          this.loginSuccess.emit(); // Emit success event

          // Clear credentials for security
          this.credentials = { username: '', password: '' };
console.log("login")
          // Navigate to a dashboard or a protected route
          this.router.navigate(['/dashboard']);
        }
      },
      (error) => {
        alert('Login failed. Invalid credentials.');
        console.error('Login error:', error);
      }
    );
  }
}
