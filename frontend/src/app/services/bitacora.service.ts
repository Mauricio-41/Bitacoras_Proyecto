import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';

export interface Bitacora {
  id?: number;
  titulo: string;
  descripcion: string;
  categoria: string;
  fecha: string;
  usuario: string;
  prioridad: 'Baja' | 'Media' | 'Alta';
}

@Injectable({
  providedIn: 'root',
})
export class BitacoraService {
  private readonly http = inject(HttpClient);
  
  // Django Backend Base API URL
  private readonly apiUrl = 'http://localhost:8000/api/bitacoras';

  // Signals for state
  readonly bitacoras = signal<Bitacora[]>([]);
  readonly isLoading = signal<boolean>(false);

  // Initial mock data for testing/fallback
  private mockBitacoras: Bitacora[] = [
    {
      id: 1,
      titulo: 'Mantenimiento de Servidores',
      descripcion: 'Se realizó el reinicio preventivo de los servidores de producción y actualización de parches de seguridad.',
      categoria: 'Mantenimiento',
      fecha: '2026-07-06T10:00:00Z',
      usuario: 'admin',
      prioridad: 'Alta',
    },
    {
      id: 2,
      titulo: 'Respaldo de Base de Datos',
      descripcion: 'Backup completo generado exitosamente y almacenado en el bucket S3 externo.',
      categoria: 'Seguridad',
      fecha: '2026-07-05T22:30:00Z',
      usuario: 'admin',
      prioridad: 'Media',
    },
    {
      id: 3,
      titulo: 'Despliegue Frontend',
      descripcion: 'Se desplegó la nueva versión de la interfaz de usuario con Tailwind CSS v4.',
      categoria: 'Desarrollo',
      fecha: '2026-07-04T15:15:00Z',
      usuario: 'admin',
      prioridad: 'Baja',
    },
    {
      id: 4,
      titulo: 'Corrección de Bug de Autenticación',
      descripcion: 'Se solucionó un problema de expiración prematura en los tokens JWT del backend de Django.',
      categoria: 'Desarrollo',
      fecha: '2026-07-03T09:40:00Z',
      usuario: 'admin',
      prioridad: 'Alta',
    }
  ];

  constructor() {
    // Load initial mock logs to signal
    this.bitacoras.set(this.mockBitacoras);
  }

  /**
   * Fetches all logs (bitacoras) from backend or falls back to local data
   */
  getBitacoras(): Observable<Bitacora[]> {
    this.isLoading.set(true);
    return this.http.get<Bitacora[]>(this.apiUrl).pipe(
      tap((data) => {
        this.bitacoras.set(data);
        this.isLoading.set(false);
      }),
      catchError((error) => {
        console.warn('Backend API not available, loading mock bitacoras:', error);
        this.bitacoras.set(this.mockBitacoras);
        this.isLoading.set(false);
        return of(this.mockBitacoras);
      })
    );
  }

  /**
   * Creates a new log entry
   */
  createBitacora(bitacora: Bitacora): Observable<Bitacora> {
    this.isLoading.set(true);
    return this.http.post<Bitacora>(this.apiUrl, bitacora).pipe(
      tap((newLog) => {
        this.bitacoras.update((current) => [newLog, ...current]);
        this.isLoading.set(false);
      }),
      catchError((error) => {
        console.warn('Backend API not available, saving mock bitacora locally:', error);
        
        // Mock save
        const createdLog: Bitacora = {
          ...bitacora,
          id: Math.max(...this.mockBitacoras.map((b) => b.id || 0)) + 1,
        };
        this.mockBitacoras = [createdLog, ...this.mockBitacoras];
        this.bitacoras.set(this.mockBitacoras);
        
        this.isLoading.set(false);
        return of(createdLog);
      })
    );
  }

  /**
   * Updates an existing log entry
   */
  updateBitacora(id: number, bitacora: Bitacora): Observable<Bitacora> {
    this.isLoading.set(true);
    return this.http.put<Bitacora>(`${this.apiUrl}/${id}/`, bitacora).pipe(
      tap((updatedLog) => {
        this.bitacoras.update((current) =>
          current.map((item) => (item.id === id ? updatedLog : item))
        );
        this.isLoading.set(false);
      }),
      catchError((error) => {
        console.warn('Backend API not available, updating mock bitacora locally:', error);
        
        const updatedLog: Bitacora = { ...bitacora, id };
        this.mockBitacoras = this.mockBitacoras.map((item) => (item.id === id ? updatedLog : item));
        this.bitacoras.set(this.mockBitacoras);
        
        this.isLoading.set(false);
        return of(updatedLog);
      })
    );
  }

  /**
   * Deletes a log entry
   */
  deleteBitacora(id: number): Observable<boolean> {
    this.isLoading.set(true);
    return this.http.delete<void>(`${this.apiUrl}/${id}/`).pipe(
      tap(() => {
        this.bitacoras.update((current) => current.filter((item) => item.id !== id));
        this.isLoading.set(false);
      }),
      map(() => true),
      catchError((error) => {
        console.warn('Backend API not available, deleting mock bitacora locally:', error);
        
        this.mockBitacoras = this.mockBitacoras.filter((item) => item.id !== id);
        this.bitacoras.set(this.mockBitacoras);
        
        this.isLoading.set(false);
        return of(true);
      })
    );
  }
}
