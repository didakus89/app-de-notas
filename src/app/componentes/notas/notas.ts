import {Component, inject} from '@angular/core';
import {NotasService} from '../../servicios/notasService';
import {NotaCard} from '../nota-card/nota-card';


@Component({
  selector: 'app-notas',
  imports: [NotaCard],
  styleUrl: './notas.css',
  templateUrl: './notas.html',
})
export class Notas {

  private notasService = inject(NotasService);

  notas = this.notasService.notas;

  borrarNota(id: number) {
    this.notasService.borrarNota(id);
  }
}
