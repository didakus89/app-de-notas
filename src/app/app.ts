import {Component} from '@angular/core';
import {AddNota} from './componentes/add-nota/add-nota';
import {Notas} from './componentes/notas/notas';

@Component({
  selector: 'app-root',
  imports: [AddNota, Notas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
