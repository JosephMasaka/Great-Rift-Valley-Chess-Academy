import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss'
})
export class TopbarComponent {
  menuOpen = false;
  isScrolled = false;
  isDark = false;

  ngOnInit() {
    // 1️⃣ Check if user has a stored theme preference
    const storedTheme = localStorage.getItem('theme');

    if (storedTheme) {
      this.isDark = storedTheme === 'dark';
    } else {
      // 2️⃣ If no preference, use system theme
      this.isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    // Apply theme
    document.documentElement.classList.toggle('dark', this.isDark);
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    document.documentElement.classList.toggle('dark', this.isDark);

    // 3️⃣ Save preference
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
  }

  @HostListener('window:scroll', [])
  onScroll() {
    this.isScrolled = window.scrollY > 5;
  }
}