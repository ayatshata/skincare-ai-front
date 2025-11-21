import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkincareService } from '../../services/skincare.service';
import { SkinAnalysisResponse, SkinType } from '../../models/skin-analysis.model';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrl: './history.component.css'
})
export class HistoryComponent {
  history: SkinAnalysisResponse[] = [];
  isLoading = false;

  constructor(private skincareService: SkincareService) {}

  ngOnInit() {
    this.loadHistory();
  }

  loadHistory() {
    this.isLoading = true;
    this.skincareService.getUserHistory().subscribe({
      next: (response) => {
        this.history = response.data || [];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Failed to load history:', error);
        this.isLoading = false;
      }
    });
  }

  formatDate(dateString: Date): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getSkinTypeName(skinType: SkinType): string {
    return SkinType[skinType] || 'Unknown';
  }

  viewAnalysisDetails(analysisId: string) {
    alert(`Viewing details for analysis: ${analysisId}\n\nThis would show the full analysis report with all recommendations.`);
    localStorage.setItem('currentAnalysisId', analysisId);
  }
}