import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  isLoggedIn: boolean = true;
  role = 'admin'; // Possible values: 'admin', 'user', or ''

  users = ['John', 'Jane', 'Bob'];
  // users = [];

  status = 'active';

  age = 20;
}
