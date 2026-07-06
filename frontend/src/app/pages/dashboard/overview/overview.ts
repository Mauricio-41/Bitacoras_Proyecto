import { Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BitacoraService } from '../../../services/bitacora.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './overview.html',
})
export class OverviewComponent implements OnInit {
  readonly bitacoraService = inject(BitacoraService);
  private readonly authService = inject(AuthService);

  // Computed signals for reactive derivations
  readonly totalCount = computed(() => this.bitacoraService.bitacoras().length);
  
  readonly highPriorityCount = computed(() => 
    this.bitacoraService.bitacoras().filter((b) => b.prioridad === 'Alta').length
  );

  readonly recentLogs = computed(() => 
    this.bitacoraService.bitacoras().slice(0, 5)
  );

  readonly latestActivity = computed(() => {
    const logs = this.bitacoraService.bitacoras();
    if (logs.length === 0) return 'Sin registros';
    
    // Sort by date descending
    const sorted = [...logs].sort((a, b) => 
      new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );
    
    return this.formatDate(sorted[0].fecha);
  });

  ngOnInit(): void {
    // Load logs from API / local fallback on init
    this.bitacoraService.getBitacoras().subscribe();
  }

  getFirstName(): string {
    const user = this.authService.currentUser();
    if (!user) return 'Usuario';
    return user.firstName || user.username;
  }

  formatDate(isoString: string): string {
    try {
      const date = new Date(isoString);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / (1000 * 60));
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (diffMins < 60) {
        return diffMins <= 1 ? 'Hace un momento' : `Hace ${diffMins} min`;
      } else if (diffHours < 24) {
        return `Hace ${diffHours} hr`;
      } else if (diffDays === 1) {
        return 'Ayer';
      } else if (diffDays < 7) {
        return `Hace ${diffDays} días`;
      } else {
        return date.toLocaleDateString('es-ES', {
          day: '2-digit',
          month: 'short',
          year: '2-digit',
        });
      }
    } catch (e) {
      return isoString;
    }
  }
}
export default OverviewComponent;
