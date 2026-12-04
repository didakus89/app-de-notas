import {Service, effect, signal} from '@angular/core';

export interface Nota {
  id: number;
  titulo: string;
  contenido: string;
  tag: string;
  date: string;
}

@Service()
export class NotasService {

  private readonly STORAGE_KEY = 'notas';

  notas = signal<Nota[]>(this.cargarNotas());

  constructor() {
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.notas()));
    });
  }

  private cargarNotas(): Nota[] {
    try {
      const notasGuardadas = localStorage.getItem(this.STORAGE_KEY);
      return notasGuardadas ? JSON.parse(notasGuardadas) : [];
    } catch {
      return [];
    }
  }

  agregarNota(titulo: string, contenido: string, tag: string) {
    const newNote: Nota = {
      id: Date.now(),
      titulo,
      contenido,
      tag,
      date: new Date().toLocaleDateString()
    };
    this.notas.update(listaActual => [newNote, ...listaActual]);
  }

  borrarNota(id: number) {
    this.notas.update(listaActual => listaActual.filter(nota => nota.id !== id));
  }
}
