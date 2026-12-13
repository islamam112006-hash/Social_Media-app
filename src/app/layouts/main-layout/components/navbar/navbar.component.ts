import { Component, HostListener, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { NotificationStateService } from '../../../../core/services/notification-state.service';
import { ThemeService } from '../../../../core/services/theme.service';
import { APP_NAME } from '../../../../core/app-brand';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  
  private router = inject(Router)
  private authenticationService = inject(AuthService)
  readonly notificationState = inject(NotificationStateService);
  readonly themeService = inject(ThemeService);
  readonly appName = APP_NAME;

  
  isAccountMenuOpen: boolean = false
  isNavbarScrolled: boolean = false
  currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  ngOnInit(): void {
    // Start global polling when navbar loads
    // Navbar is always present when logged in → perfect place to start
    this.notificationState.startPolling();
  }

  // Presentation only: lets the fixed navbar pick up a very light tint
  // once the page has scrolled. It never hides and never changes behaviour.
  @HostListener('window:scroll')
  handleWindowScroll(): void {
    if (typeof window === 'undefined') return;
    this.isNavbarScrolled = window.scrollY > 8;
  }

  
  logout(): void {
    this.notificationState.stopPolling();
    this.authenticationService.logout();
  }

  toggleAccountMenu(): void {
    this.isAccountMenuOpen = !this.isAccountMenuOpen;
  }
}
