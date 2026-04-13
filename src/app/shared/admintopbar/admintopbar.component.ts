import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone:true,
  selector: 'app-admin-topbar',
  imports: [CommonModule, RouterModule],
  templateUrl: './admintopbar.component.html',
  styleUrl: './admintopbar.component.scss'
})
export class AdminTopBarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();

  isDark = false;

  ngOnInit() {
    this.isDark = document.documentElement.classList.contains('dark');
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    document.documentElement.classList.toggle('dark', this.isDark);
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
  }
}
