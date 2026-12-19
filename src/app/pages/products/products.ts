import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  // *******************************************
  // Passing a route parameter using Navigate().
  // *******************************************
  // viewDetails(productId: number) {
  //   // Navigate to the product details page with the given product ID
  //   this.router.navigate(['/pages/product-details', productId]);
  //   // console.log(productId);
  // }

  // *******************************************
  // Reading Query Parameters using routerLink
  // *******************************************
  ngOnInit() {
    // this.activatedRoute.queryParamMap.subscribe((params) => {
    //   const category = params.get('category');
    //   const sort = params.get('sort');
    //   console.log(`Category: ${category} | Sort: ${sort}`);
    // });
  }

  // *******************************************
  // Passing a Query parameter using Navigate().
  // *******************************************
  viewDetails(categ: string, sortMethod: string) {
    this.router.navigate(['/pages/products'], {
      queryParams: { category: categ, sort: sortMethod },
    });
    console.log(`Categ: ${categ} | Sort: ${sortMethod}`);
  }
}
