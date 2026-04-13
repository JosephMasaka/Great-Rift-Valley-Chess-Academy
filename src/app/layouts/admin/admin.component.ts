import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AdminTopBarComponent } from '../../shared/admintopbar/admintopbar.component';
import { AdminSideBarComponent } from '../../shared/adminsidebar/adminsidebar.component';

@Component({
  standalone:true,
  selector: 'app-admin',
  imports: [
    CommonModule,
    RouterModule,
    AdminTopBarComponent,
    AdminSideBarComponent
  ],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {
  sidebarOpen = true;
  collapsed: any = true;

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
