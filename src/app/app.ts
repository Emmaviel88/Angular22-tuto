import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { User } from './user/user';
import { DataBinding } from './data-binding/data-binding';

@Component({
  // imports: [RouterOutlet, User, DataBinding],
  imports: [RouterOutlet, RouterLink, RouterLinkActive],

  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular22-tuto');
}
