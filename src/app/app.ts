import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import {AddNota} from './componentes/add-nota/add-nota';

@Component({
  imports: [AddNota],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('notas');
}
