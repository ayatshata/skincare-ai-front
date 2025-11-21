import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AnalysisComponent } from './pages/analysis/analysis.component';
import { ProductsComponent } from './pages/products/products.component';
import { HistoryComponent } from './pages/history/history.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'analysis', component: AnalysisComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'history', component: HistoryComponent },
  { path: '**', redirectTo: '' }
];