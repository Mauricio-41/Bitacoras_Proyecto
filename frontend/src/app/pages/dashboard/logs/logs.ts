import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BitacoraService, Bitacora } from '../../../services/bitacora.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-logs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './logs.html',
})
export class LogsComponent implements OnInit {
  readonly bitacoraService = inject(BitacoraService);
  private readonly authService = inject(AuthService);

  readonly searchQuery = signal('');
  readonly selectedCategory = signal('Todos');
  readonly isModalOpen = signal(false);
  readonly isEditMode = signal(false);
  readonly selectedLog = signal<Bitacora | null>(null);

  // Form Fields
  formTitulo = '';
  formDescripcion = '';
  formCategoria = 'General';
  formPrioridad: 'Baja' | 'Media' | 'Alta' = 'Media';

  readonly categories = ['Todos', 'Mantenimiento', 'Desarrollo', 'Seguridad', 'General'];

  // Computed signal to filter logs in real time
  readonly filteredBitacoras = computed(() => {
    const logs = this.bitacoraService.bitacoras();
    const query = this.searchQuery().toLowerCase().trim();
    const cat = this.selectedCategory();

    return logs.filter((log) => {
      const matchesSearch = 
        log.titulo.toLowerCase().includes(query) ||
        log.descripcion.toLowerCase().includes(query) ||
        log.usuario.toLowerCase().includes(query);

      const matchesCategory = cat === 'Todos' || log.categoria === cat;

      return matchesSearch && matchesCategory;
    });
  });

  ngOnInit(): void {
    this.bitacoraService.getBitacoras().subscribe();
  }

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery.set(target.value);
  }

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  openAddModal(): void {
    this.isEditMode.set(false);
    this.selectedLog.set(null);
    this.resetForm();
    this.isModalOpen.set(true);
  }

  openEditModal(log: Bitacora): void {
    this.isEditMode.set(true);
    this.selectedLog.set(log);
    this.formTitulo = log.titulo;
    this.formDescripcion = log.descripcion;
    this.formCategoria = log.categoria;
    this.formPrioridad = log.prioridad;
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
    this.resetForm();
  }

  viewDetails(log: Bitacora): void {
    this.isEditMode.set(false);
    this.selectedLog.set(log);
  }

  clearSelectedLog(): void {
    this.selectedLog.set(null);
  }

  saveLog(): void {
    if (!this.formTitulo.trim() || !this.formDescripcion.trim()) return;

    const currentUser = this.authService.currentUser()?.username || 'admin';
    const logData: Bitacora = {
      titulo: this.formTitulo.trim(),
      descripcion: this.formDescripcion.trim(),
      categoria: this.formCategoria,
      prioridad: this.formPrioridad,
      fecha: this.isEditMode() && this.selectedLog() 
        ? this.selectedLog()!.fecha 
        : new Date().toISOString(),
      usuario: this.isEditMode() && this.selectedLog() 
        ? this.selectedLog()!.usuario 
        : currentUser,
    };

    if (this.isEditMode() && this.selectedLog()) {
      const id = this.selectedLog()!.id!;
      this.bitacoraService.updateBitacora(id, logData).subscribe({
        next: () => this.closeModal()
      });
    } else {
      this.bitacoraService.createBitacora(logData).subscribe({
        next: () => this.closeModal()
      });
    }
  }

  deleteLog(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar esta bitácora?')) {
      this.bitacoraService.deleteBitacora(id).subscribe();
    }
  }

  formatFullDate(isoString: string): string {
    if (!isoString) return '';
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (e) {
      return isoString;
    }
  }

  private resetForm(): void {
    this.formTitulo = '';
    this.formDescripcion = '';
    this.formCategoria = 'General';
    this.formPrioridad = 'Media';
  }
}
export default LogsComponent;
