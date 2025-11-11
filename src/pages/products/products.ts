import { Component, signal, inject, OnInit } from '@angular/core';
import { ProductModel } from '../../models/product';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products = signal<ProductModel[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  
  url = 'https://script.google.com/macros/s/AKfycbyhp2QdTsdVjqFv1qPxSAmvY5tGdtUu7xwjjvKn-0wNtikMysSnWHAER97kEVJYau4mLA/exec';

  private http = inject(HttpClient);

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.loading.set(true);
    this.error.set(null);
    
    this.http.get<{ success: boolean; data: ProductModel[]; count: number }>(this.url)
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.products.set(response.data);
          } else {
            this.error.set('Failed to load products');
          }
          console.log(response.data)
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Error fetching the products:', err);
          this.error.set('An error occurred while loading products');
          this.loading.set(false);
        }
      });
  }
}