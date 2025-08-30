import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from '../login/login';
import { RegisterComponent } from '../register/register';

@Component({
  selector: 'app-auth-modal',
  standalone: true,
  imports: [
    CommonModule,
    LoginComponent, // Correctly importing a standalone component
    RegisterComponent // Correctly importing a standalone component
  ],
  templateUrl: './auth-modal.html',
  styleUrls: ['./auth-modal.css']
})
export class AuthModalComponent {
  @Input() isModalVisible = false;
  @Output() modalClose = new EventEmitter<void>();

  // Renamed from 'showLogin' to 'isLoginView' for consistency
  isLoginView = true;

  // Renamed from 'toggleForm' to 'toggleView'
  toggleView() {
    this.isLoginView = !this.isLoginView;
  }

  // Renamed from 'onClose' to 'closeAuthModal'
  closeAuthModal() {
    this.modalClose.emit();
  }
}
