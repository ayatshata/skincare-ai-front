import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SkincareService } from '../../services/skincare.service';
import { SkinAnalysisRequest, SkinAnalysisResponse, SkinType, ProductRecommendation } from '../../models/skin-analysis.model';

@Component({
  selector: 'app-analysis',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './analysis.component.html',
  styleUrl: './analysis.component.css'
})
export class AnalysisComponent {
  skinType = SkinType;
  analysisRequest: SkinAnalysisRequest = {
    skinType: SkinType.Normal,
    concerns: [],
    symptoms: [],
    additionalNotes: ''
  };

  symptomsText: string = '';
  selectedConcerns = {
    acne: false,
    dryness: false,
    oiliness: false,
    redness: false,
    aging: false,
    darkSpots: false
  };

  analysisResults: SkinAnalysisResponse | null = null;
  isLoading = false;

  constructor(private skincareService: SkincareService) {}

  onSubmit() {
    if (this.isLoading) return;

    // Convert selected concerns to array
    this.analysisRequest.concerns = Object.keys(this.selectedConcerns)
      .filter(key => this.selectedConcerns[key as keyof typeof this.selectedConcerns]);

    // Convert symptoms text to array
    this.analysisRequest.symptoms = this.symptomsText
      .split('\n')
      .filter(s => s.trim());

    this.isLoading = true;

    this.skincareService.analyzeSkin(this.analysisRequest).subscribe({
      next: (response) => {
        this.analysisResults = response.data!;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Analysis failed:', error);
        alert('Analysis failed. Please try again.');
        this.isLoading = false;
      }
    });
  }

  getRoutineAdviceLines(): string[] {
    if (!this.analysisResults?.routineAdvice) return [];
    return this.analysisResults.routineAdvice.split('\n').filter(line => line.trim());
  }
}