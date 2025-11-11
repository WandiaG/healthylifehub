import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { ProductModel } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private url = 'https://script.google.com/macros/s/AKfycbyhp2QdTsdVjqFv1qPxSAmvY5tGdtUu7xwjjvKn-0wNtikMysSnWHAER97kEVJYau4mLA/exec';

  private readonly http = inject(HttpClient);

  getProducts() {
    return this.http.get<{ success: boolean; data: ProductModel[]; count: number }>(this.url);
  }

  getProduct(id: number) {
    return this.http.get<{ success: boolean; data: ProductModel }>(`${this.url}?id=${id}`);
  }
  deleteProduct(id: number) {
    return this.http.delete(`${this.url}?id=${id}`)
  }
  updateProduct(id: number, data: ProductModel) {
    return this.http.put(`${this.url}?id=${id}`, data)
  }
  createProduct(data: ProductModel) {
    return this.http.post(this.url, data)

  }
  



  
} 
