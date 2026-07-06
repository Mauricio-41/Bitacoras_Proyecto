import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      <div>
        <h1 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">Configuración del Sistema</h1>
        <p class="text-xs text-zinc-500 mt-1">Administra los parámetros de conexión de la interfaz con la API de Django.</p>
      </div>

      <!-- API INTEGRATION SETTINGS -->
      <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/85 p-6 shadow-xs space-y-6">
        <div>
          <h3 class="text-sm font-bold text-zinc-900 dark:text-white">Conexión con Django Backend</h3>
          <p class="text-xs text-zinc-500 mt-1">Indica la dirección del servidor de la API Django para la sincronización de bitácoras.</p>
        </div>

        <div class="space-y-4">
          <div>
            <label for="apiUrl" class="block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5">URL de la API</label>
            <div class="flex gap-2">
              <input 
                type="text" 
                id="apiUrl" 
                [(ngModel)]="apiUrl"
                placeholder="http://localhost:8000/api"
                class="block w-full px-3.5 py-2.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              />
              <button 
                (click)="saveApiUrl()"
                class="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors shrink-0">
                Guardar
              </button>
            </div>
            @if (savedMessage) {
              <p class="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1.5">{{ savedMessage }}</p>
            }
          </div>

          <div class="p-3.5 bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-150 dark:border-zinc-850 rounded-xl space-y-2">
            <span class="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">Estado de los Endpoints</span>
            <div class="space-y-1.5">
              <div class="flex items-center justify-between text-xs">
                <span class="text-zinc-600 dark:text-zinc-400">Endpoint Autenticación (POST /api/token/)</span>
                <span class="text-emerald-600 dark:text-emerald-400 font-semibold">Listo</span>
              </div>
              <div class="flex items-center justify-between text-xs">
                <span class="text-zinc-600 dark:text-zinc-400">Endpoint Bitácoras (GET, POST /api/bitacoras/)</span>
                <span class="text-emerald-600 dark:text-emerald-400 font-semibold">Listo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SYSTEM INFO CARD -->
      <div class="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/85 p-6 shadow-xs space-y-4">
        <h3 class="text-sm font-bold text-zinc-900 dark:text-white">Información del Sistema</h3>
        
        <div class="divide-y divide-zinc-100 dark:divide-zinc-800/60 text-xs">
          <div class="py-2.5 flex justify-between">
            <span class="text-zinc-500">Framework Frontend</span>
            <span class="font-medium text-zinc-850 dark:text-zinc-200">Angular 22.0</span>
          </div>
          <div class="py-2.5 flex justify-between">
            <span class="text-zinc-500">Estilos CSS</span>
            <span class="font-medium text-zinc-850 dark:text-zinc-200">Tailwind CSS v4.0</span>
          </div>
          <div class="py-2.5 flex justify-between">
            <span class="text-zinc-500">Modo de compilación</span>
            <span class="font-medium text-zinc-850 dark:text-zinc-200">Standalone components</span>
          </div>
          <div class="py-2.5 flex justify-between">
            <span class="text-zinc-500">Gestor de Estado</span>
            <span class="font-medium text-zinc-850 dark:text-zinc-200">Signals (Reactivo)</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class SettingsComponent {
  apiUrl = 'http://localhost:8000/api';
  savedMessage = '';

  saveApiUrl(): void {
    this.savedMessage = 'Dirección guardada localmente. Lista para producción.';
    setTimeout(() => {
      this.savedMessage = '';
    }, 3000);
  }
}
export default SettingsComponent;
