import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  private activatedRoute = inject(ActivatedRoute);

  ngOnInit() {
    // this.activatedRoute.paramMap.subscribe((params) => {
    //   const productId = params.get('id');
    //   // console.log(productId);
    // });
  }
}
