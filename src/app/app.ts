import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomPipe } from '../pipes/custom-pipe';

@Component({
  selector: 'app-root',
  imports: [CustomPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('demo-one');
  car = 'lorem ipsum ';
}
