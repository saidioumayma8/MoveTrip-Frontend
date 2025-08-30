import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-caravane',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './caravane.html',
  styleUrl: './caravane.css'
})
export class Caravane implements OnInit {
  caravanes: any[] = [];
  errorMessage: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getAllCaravanes();
  }

  getAllCaravanes(): void {
    const url = 'http://localhost:8081/api/caravanes';

    this.http.get<any[]>(url)
      .subscribe({
        next: (data) => {
          this.caravanes = data;
          console.log('Caravans fetched successfully:', this.caravanes);
        },
        error: (error) => {
          this.errorMessage = 'Failed to load caravans. Please check the backend connection.';
          console.error('Error fetching caravans', error);
        }
      });
  }
}
