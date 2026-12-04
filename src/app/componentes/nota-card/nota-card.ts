import {Component, input, output} from '@angular/core';
import {Nota} from '../../servicios/notasService';

@Component({
  selector: 'app-nota-card',
  templateUrl: './nota-card.html',
  styleUrl: './nota-card.css',
  host: {class: 'block'}, // para que la tarjeta ocupe su espacio en el grid
})
export class NotaCard {
  nota = input.required<Nota>();
  borrar = output<number>();
}
