import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookComponent } from './book/book';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BookComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('bookfront');
}
