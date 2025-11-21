import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  SkinAnalysisRequest, 
  SkinAnalysisResponse, 
  ApiResponse 
} from '../models/skin-analysis.model';

@Injectable({
  providedIn: 'root'
})
export class SkincareService {
  private apiUrl = '/api/skincare';

  constructor(private http: HttpClient) {}

  analyzeSkin(request: SkinAnalysisRequest): Observable<ApiResponse<SkinAnalysisResponse>> {
    return this.http.post<ApiResponse<SkinAnalysisResponse>>(`${this.apiUrl}/analyze`, request);
  }

  getAnalysis(analysisId: string): Observable<ApiResponse<SkinAnalysisResponse>> {
    return this.http.get<ApiResponse<SkinAnalysisResponse>>(`${this.apiUrl}/analysis/${analysisId}`);
  }

  getUserHistory(): Observable<ApiResponse<SkinAnalysisResponse[]>> {
    return this.http.get<ApiResponse<SkinAnalysisResponse[]>>(`${this.apiUrl}/history`);
  }
}