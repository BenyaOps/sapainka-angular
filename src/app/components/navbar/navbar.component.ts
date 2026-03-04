import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  isScrolled = signal(false);
  isSearchOpen = signal(false);
  searchQuery = signal('');

  // Listen to window scroll events to update the isScrolled signal
  @HostListener('window:scroll') 
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 40);
  }

  // Toggle the search input visibility
  toggleSearch(): void {
    this.isSearchOpen.update(v => !v);
    if (!this.isSearchOpen()) {
      this.searchQuery.set('');
    }
  }

  // Handle the search form submission
  onSearch(event: Event): void {
    event.preventDefault();
    const query = this.searchQuery();
    if (query.trim()) {
      console.log('Buscando candidato:', query);
      // Navigate to search results
    }
  }
}
