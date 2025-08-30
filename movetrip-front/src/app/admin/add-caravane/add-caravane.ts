import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-caravane',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-caravane.html',
  styleUrls: ['./add-caravane.css']
})
export class AddCaravaneComponent implements OnInit {
  newCaravane = {
    name: '',
    description: '',
    type: 'Camping-car',
    capacity: 1,
    pricePerDay: 0,
    imageUrls: '',
    city: '',
    isAvailable: true,
    ownerId: 1
  };

  successMessage: string = '';
  errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    // 🔹 No mock login needed. Rely on real token from login component.
  }

  onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    const caravanData = {
      ...this.newCaravane,
      imageUrls: this.newCaravane.imageUrls
        .split(',')
        .map(url => url.trim())
        .filter(url => url.length > 0)
    };

    // 🔹 Corrected: Use the same key as the login component
    const token = localStorage.getItem('jwtToken');

    if (!token) {
      this.errorMessage = 'Authentication token not found. Please log in.';
      console.error('Authentication token not found.');
      return;
    }

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });

    this.http.post('http://localhost:8081/api/caravanes', caravanData, {
      headers: headers
    }).subscribe(
      (response) => {
        console.log('Caravane added successfully', response);
        this.successMessage = 'Caravane added successfully!';

        setTimeout(() => {
          this.router.navigate(['/admin/dashboard']);
        }, 2000);
      },
      (error: HttpErrorResponse) => {
        console.error('Error adding caravane', error);
        if (error.status === 403) {
          this.errorMessage = 'Access denied. Please check backend security or JWT filter.';
        } else if (error.status === 0) {
          this.errorMessage = 'Backend not reachable. Make sure Spring Boot is running on port 8081.';
        } else {
          this.errorMessage = 'Failed to add caravane. Check your input.';
        }
      }
    );
  }
}
