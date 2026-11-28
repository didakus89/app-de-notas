import {Component, effect, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';

interface Nota {
  id: number;
  titulo: string;
  contenido: string;
  tag: string;
  date: string;
}

@Component({
  imports: [
    FormsModule
  ],
  selector: 'app-add-nota',
  styleUrl: './add-nota.css',
  templateUrl: './add-nota.html',
})

export class AddNota {

  private readonly STORAGE_KEY = 'notas'

  notas = signal<Nota[]>(this.cargarNotas());

  newTitle = signal('');
  newContent = signal('');
  newTag = signal('ideas');


  constructor() {
    effect(()=> {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.notas()));
    })
  }

  private cargarNotas(): Nota[] {
    const notasGuardadas = localStorage.getItem(this.STORAGE_KEY);
    return notasGuardadas ? JSON.parse(notasGuardadas) : [];
  }

  saveNote() {
    if (!this.newTitle().trim() || !this.newContent().trim()) return;

    const newNote: Nota = {
      id: Date.now(),
      titulo: this.newTitle(),
      contenido: this.newContent(),
      tag: this.newTag(),
      date: new Date().toLocaleDateString()
    };

    this.notas.update(listaActual => [newNote, ...listaActual]);

    this.newTitle.set('');
    this.newContent.set('');
    this.newTag.set('ideas');

  }
  borrarNota(id: number) {
    this.notas.update(listaActual => listaActual.filter(nota => nota.id !== id));
  }
}
