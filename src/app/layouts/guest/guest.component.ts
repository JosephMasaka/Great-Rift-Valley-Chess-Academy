import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TopbarComponent } from '../../shared/topbar/topbar.component';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  standalone:true,
  selector: 'app-guest',
  imports: [RouterOutlet, CommonModule, TopbarComponent, FooterComponent],
  templateUrl: './guest.component.html',
  styleUrl: './guest.component.scss'
})
export class GuestComponent {

}
