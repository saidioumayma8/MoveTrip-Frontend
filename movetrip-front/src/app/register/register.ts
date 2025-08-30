// In your register.component.ts file
import { Component, EventEmitter, Output } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {Router} from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  user = { username: '', email: '', password: '' };
  private readonly API_URL = 'http://localhost:8081/auth';

  @Output() registerSuccess = new EventEmitter<void>();

  constructor(private http: HttpClient, private router: Router) { }

  onRegister(): void {
    this.http.post(`${this.API_URL}/addNewUser`, this.user).subscribe(
      // This is the success block
      (response) => {
        // Log the full response to the console to see what the backend is sending
        console.log('Registration successful:', response);

        // Clear the form fields
        this.user = { username: '', email: '', password: '' };

        // Tell the parent component to close the modal
        this.registerSuccess.emit();

        // Navigate the user directly to the login page
        this.router.navigate(['/login']);
      },
      // This is the error block
      (error) => {
        console.error('Registration error:', error);

        // Check for specific error messages from the backend
        if (error.status === 400 && error.error) {
          alert(error.error); // Keep this alert to show the specific error message to the user
        } else {
          alert('Registration failed. Please try again.'); // Generic error message
        }
      }
    );
  }
}
