import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink } from '@angular/router'; // Import RouterLink

@Component({
  selector: 'app-sidebar',
  standalone: true, // Declare as standalone
  imports: [RouterLink], // RouterLink is used in the template
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
  @Output() closeRequested = new EventEmitter<void>();

  closeSidebar() {
    this.closeRequested.emit();
  }
}
