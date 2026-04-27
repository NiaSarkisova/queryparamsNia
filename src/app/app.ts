import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SerchItem } from './serch-item/serch-item';

@Component({
  selector: 'app-root',
  imports: [SerchItem],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('QueryParamsNia');
}
