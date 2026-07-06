import { Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly isSidebarCollapsed = signal(false);
  readonly isMobileMenuOpen = signal(false);
  readonly isDarkMode = signal<boolean>(false);

  constructor() {
    // Read theme preference from storage on load
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      this.isDarkMode.set(true);
    }

    // Effect to toggle the dark class on document element so Tailwind works globally
    effect(() => {
      if (this.isDarkMode()) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    });
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed.update((val) => !val);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((val) => !val);
  }

  toggleDarkMode(): void {
    this.isDarkMode.update((dark) => {
      const newVal = !dark;
      localStorage.setItem('theme', newVal ? 'dark' : 'light');
      return newVal;
    });
  }

  onLogout(): void {
    this.authService.logout();
  }

  getUsername(): string {
    const user = this.authService.currentUser();
    if (!user) return 'Usuario';
    return user.firstName && user.lastName 
      ? `${user.firstName} ${user.lastName}` 
      : user.username;
  }

  getUserRole(): string {
    return this.authService.currentUser()?.role || 'Operador';
  }

  getUserInitials(): string {
    const user = this.authService.currentUser();
    if (!user) return 'U';
    const name = user.firstName || user.username;
    return name.charAt(0).toUpperCase();
  }

  getPageTitle(): string {
    const url = this.router.url;
    if (url.includes('/overview')) {
      return 'Panel General';
    } else if (url.includes('/logs')) {
      return 'Gestión de Bitácoras';
    } else if (url.includes('/profile')) {
      return 'Mi Perfil';
    } else if (url.includes('/settings')) {
      return 'Configuración del Sistema';
    }
    return 'Panel de Control';
  }
}
export default DashboardComponent;
