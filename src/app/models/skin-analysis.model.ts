export interface SkinAnalysisRequest {
  skinType: SkinType;
  concerns: string[];
  symptoms: string[];
  additionalNotes?: string;
}

export interface SkinAnalysisResponse {
  analysisId: string;
  skinType: SkinType;
  identifiedConditions: string[];
  analysisSummary: string;
  recommendedIngredients: string[];
  ingredientsToAvoid: string[];
  recommendedProducts: ProductRecommendation[];
  routineAdvice: string;
  createdAt: Date;
}

export interface ProductRecommendation {
  productId: number;
  name: string;
  description: string;
  category: ProductCategory;
  brand: string;
  price: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  recommendationReason: string;
  keyIngredients: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors: string[];
}

export enum SkinType {
  Normal = 1,
  Dry = 2,
  Oily = 3,
  Combination = 4,
  Sensitive = 5
}

export enum ProductCategory {
  Cleanser = 1,
  Moisturizer = 2,
  Serum = 3,
  Sunscreen = 4,
  Treatment = 5,
  Mask = 6,
  Toner = 7
}

export interface ProductSearchRequest {
  query?: string;
  category?: ProductCategory;
  skinType?: SkinType;
  ingredients?: string[];
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  pageSize?: number;
}