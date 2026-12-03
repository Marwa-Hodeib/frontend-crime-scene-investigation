import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  isOpen = signal(false);

  navItems = [
    { label: 'About Me', path: '/' },
    { label: 'UX Crimes', path: '/ux-crimes' },
    { label: 'Angular Crimes', path: '/angular-crimes' },
    { label: 'JavaScript Visual Lab', path: '/javascript-crimes' },
    { label: 'CSS Crimes', path: '/css-crimes' },
  ];

  toggle() {
    this.isOpen.set(!this.isOpen());
  }

  close() {
    this.isOpen.set(false);
  }
}
