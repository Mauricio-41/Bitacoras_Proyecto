import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      <div>
        <h1 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">Perfil del Usuario</h1>
        <p class="text-xs text-zinc-500 mt-1">Información de tu cuenta y roles asignados.</p>
      </div>

      <!-- PROFILE CARD -->
      <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/85 shadow-xs overflow-hidden">
        <div class="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        <div class="px-6 pb-6 relative">
          <!-- Avatar overlay -->
          <div class="absolute -top-10 left-6 h-20 w-20 rounded-2xl border-4 border-white dark:border-zinc-900 bg-indigo-100 dark:bg-zinc-800 flex items-center justify-center font-bold text-2xl text-indigo-600 dark:text-indigo-400 shadow-md">
            {{ getInitials() }}
          </div>
          
          <div class="pt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 class="text-lg font-bold text-zinc-900 dark:text-white">{{ getFullName() }}</h2>
              <p class="text-xs text-zinc-500 mt-0.5">{{ getRole() }}</p>
            </div>
            
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30 self-start sm:self-auto">
              Cuenta Activa
            </span>
          </div>

          <!-- Info Fields -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800/60">
            <div>
              <span class="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">Nombre de Usuario</span>
              <span class="text-sm font-medium text-zinc-800 dark:text-zinc-200 block mt-1">{{ getUsername() }}</span>
            </div>

            <div>
              <span class="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">Correo Electrónico</span>
              <span class="text-sm font-medium text-zinc-800 dark:text-zinc-200 block mt-1">{{ getEmail() }}</span>
            </div>

            <div>
              <span class="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">Rol del Sistema</span>
              <span class="text-sm font-medium text-zinc-800 dark:text-zinc-200 block mt-1">{{ getRole() }}</span>
            </div>

            <div>
              <span class="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">Identificador de Usuario (ID)</span>
              <span class="text-sm font-medium text-zinc-850 dark:text-zinc-200 block mt-1">#{{ getId() }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- MOCK ACTIONS CARD -->
      <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/85 p-6 shadow-xs">
        <h3 class="text-sm font-bold text-zinc-900 dark:text-white mb-4">Seguridad de la Cuenta</h3>
        <div class="space-y-4">
          <div class="flex items-center justify-between p-3.5 bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-150 dark:border-zinc-850 rounded-xl">
            <div>
              <p class="text-xs font-semibold text-zinc-850 dark:text-zinc-200">Cambiar Contraseña</p>
              <p class="text-[10px] text-zinc-500 mt-0.5">Actualiza tu contraseña de acceso periódicamente.</p>
            </div>
            <button class="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold transition-colors">
              Modificar
            </button>
          </div>

          <div class="flex items-center justify-between p-3.5 bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-150 dark:border-zinc-850 rounded-xl">
            <div>
              <p class="text-xs font-semibold text-zinc-850 dark:text-zinc-200">Autenticación en Dos Pasos (2FA)</p>
              <p class="text-[10px] text-zinc-500 mt-0.5">Añade una capa extra de seguridad a tu cuenta.</p>
            </div>
            <span class="text-[10px] font-semibold text-zinc-400">No Configurado</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ProfileComponent {
  private readonly authService = inject(AuthService);

  getUsername(): string {
    return this.authService.currentUser()?.username || 'admin';
  }

  getEmail(): string {
    return this.authService.currentUser()?.email || 'admin@proyecto.com';
  }

  getFullName(): string {
    const user = this.authService.currentUser();
    if (!user) return 'Administrador';
    return user.firstName && user.lastName 
      ? `${user.firstName} ${user.lastName}` 
      : 'Administrador del Sistema';
  }

  getRole(): string {
    return this.authService.currentUser()?.role || 'Administrator';
  }

  getId(): number {
    return this.authService.currentUser()?.id || 1;
  }

  getInitials(): string {
    const user = this.authService.currentUser();
    const name = user?.firstName || user?.username || 'A';
    return name.charAt(0).toUpperCase();
  }
}
export default ProfileComponent;
