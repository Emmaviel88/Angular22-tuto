import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  title = 'Home Component';

  // price = 98;
  price = 0;
  quantity = 2;

  getMessage() {
    return 'example of template message';
  }

  showMessage(e: Event) {
    console.log(e.target);
  }

  getValue(e: Event) {
    console.log((e.target as HTMLInputElement).value);
  }
}
