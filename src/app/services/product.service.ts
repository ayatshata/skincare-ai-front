import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  ApiResponse, 
  ProductRecommendation, 
  ProductSearchRequest,
  SkinType
} from '../models/skin-analysis.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = '/api/products';

  constructor(private http: HttpClient) {}

  searchProducts(request: ProductSearchRequest): Observable<ApiResponse<ProductRecommendation[]>> {
    return this.http.post<ApiResponse<ProductRecommendation[]>>(`${this.apiUrl}/search`, request);
  }

  getProduct(productId: number): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/${productId}`);
  }

  getRecommendations(skinType: SkinType, concerns: string[]): Observable<ApiResponse<ProductRecommendation[]>> {
    let params = new HttpParams()
      .set('skinType', skinType.toString())
      .set('concerns', concerns.join(','));

    return this.http.get<ApiResponse<ProductRecommendation[]>>(`${this.apiUrl}/recommendations`, { params });
  }
}