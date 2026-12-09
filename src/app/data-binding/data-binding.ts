import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-data-binding',
  styleUrl: './data-binding.css',
  templateUrl: './data-binding.html',
})
export class DataBinding {
  name: string = 'Emmaviel';

  topics: string = 'There are actually 4 types of Data Binding';

  image: string =
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUVwceMxLVh1mjoD0BbaPcYmmRjoSL5AGoLx5fdeWYdA&s=10';
}
