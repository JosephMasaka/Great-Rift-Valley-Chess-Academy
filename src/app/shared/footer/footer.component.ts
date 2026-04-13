import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

  year = new Date().getFullYear();

  integrations = [
    'TikTok Videos',
    'Instagram Reels',
    'YouTube Shorts',
    'Facebook Videos',
    'Podcasts to Clips'
  ];

  product = [
    'Pricing',
    'Login',
    'Affiliates',
    'API (Coming Soon)',
    'Features'
  ];

  resources = [
    'Blog',
    'Creator Guides',
    'Content Playbooks',
    'Help Center',
    'Tutorials'
  ];

  company = [
    'About',
    'Privacy Policy',
    'Terms of Service',
    'Contact'
  ];

}