export type SeverityLevel = 'Healthy' | 'Low' | 'Medium' | 'High';

export type PreprocessStep = 'original' | 'preprocessed' | 'segmented' | 'heatmap' | 'overlay';

export interface ProbabilityItem {
  disease: string;
  probability: number; // between 0 and 100
}

export interface RecommendationSet {
  chemical: string[];
  organic: string[];
  monitoring: string[];
}

export interface PredictionData {
  diseaseName: string;
  scientificName: string;
  cropType: string;
  severity: SeverityLevel;
  confidence: number; // 0 to 100
  description: string;
  symptoms: string[];
  recommendations: RecommendationSet;
  probabilities: ProbabilityItem[];
  preprocessedUrls?: {
    original: string;
    preprocessed: string;
    segmented: string;
    heatmap: string;
    overlay: string;
  };
  stats: {
    predictionId: string;
    timestamp: string;
    inferenceTimeMs: number;
    modelVersion: string;
    resolution: string;
  };
}

export interface FirebaseUser {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}
