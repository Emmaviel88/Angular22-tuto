import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-data-binding',
  styleUrl: './data-binding.css',
  templateUrl: './data-binding.html',
})
export class DataBinding {
  name: string = 'Emmaviel';

  topics: string = "This text (from 'topics' string variable) is displayed using property binding";

  image: string =
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUVwceMxLVh1mjoD0BbaPcYmmRjoSL5AGoLx5fdeWYdA&s=10';

  onClick() {
    alert('Button clicked!');
  }

  onCountryChange(event: Event) {
    // alert('Country-selection changed!');
    console.log(`Country-selection changed for ${(<HTMLSelectElement>event.target).value}`);
  }
}
