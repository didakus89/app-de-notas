import {Component, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {NotasService} from '../../servicios/notasService';

@Component({
  imports: [FormsModule],
  selector: 'app-add-nota',
  styleUrl: './add-nota.css',
  templateUrl: './add-nota.html',
})
export class AddNota {

  private notasService = inject(NotasService);

  newTitle = signal('');
  newContent = signal('');
  newTag = signal('ideas');

  saveNote() {
    if (!this.newTitle().trim() || !this.newContent().trim()) return;

    this.notasService.agregarNota(this.newTitle(), this.newContent(), this.newTag());

    this.newTitle.set('');
    this.newContent.set('');
    this.newTag.set('ideas');
  }
}
