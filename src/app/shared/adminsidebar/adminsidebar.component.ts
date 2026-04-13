import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone:true,
  selector: 'app-admin-sidebar',
  imports: [CommonModule, RouterModule],
  templateUrl: './adminsidebar.component.html',
  styleUrl: './adminsidebar.component.scss'
})
export class AdminSideBarComponent {
  @Input() collapsed = false;

  menu = [
    { label: 'Dashboard', icon: 'bi-speedometer2', link: '/admin' },
    { label: 'Users', icon: 'bi-people', link: '/admin/users' },
    { label: 'Content', icon: 'bi-play-btn', link: '/admin/content' },
    { label: 'Analytics', icon: 'bi-graph-up', link: '/admin/analytics' },
    { label: 'Settings', icon: 'bi-gear', link: '/admin/settings' }
  ];
}
