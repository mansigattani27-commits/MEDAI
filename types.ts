
export interface Symptom {
  id: string;
  name: string;
  category: 'General' | 'Respiratory' | 'Digestive' | 'Skin' | 'Neurological' | 'Other';
}

export interface Recommendation {
  condition: string;
  confidence: number;
  description: string;
  dietaryAdvice: string[];
  lifestyleChanges: string[];
  precautions: string[];
  medications: string[];
  furtherTests: string[];
  emergencyCare: string[];
}

export interface AnalysisState {
  isLoading: boolean;
  result: Recommendation | null;
  error: string | null;
}
