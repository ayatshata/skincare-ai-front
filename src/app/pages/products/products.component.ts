import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { ProductSearchRequest, ProductRecommendation, SkinType, ProductCategory } from '../../models/skin-analysis.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  skinType = SkinType;
  productCategory = ProductCategory;
  
  searchRequest: ProductSearchRequest = {
    page: 1,
    pageSize: 20
  };

  products: ProductRecommendation[] = [];
  isLoading = false;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.onSearch();
  }

  onSearch() {
    this.isLoading = true;
    this.productService.searchProducts(this.searchRequest).subscribe({
      next: (response) => {
        this.products = response.data || [];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Search failed:', error);
        this.isLoading = false;
      }
    });
  }

  getCategoryName(category: ProductCategory): string {
    return ProductCategory[category] || 'Unknown';
  }

  addToFavorites(productId: number) {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (!favorites.includes(productId)) {
      favorites.push(productId);
      localStorage.setItem('favorites', JSON.stringify(favorites));
      alert('Product added to favorites!');
    } else {
      alert('Product already in favorites!');
    }
  }
}