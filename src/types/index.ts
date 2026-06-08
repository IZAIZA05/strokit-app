export interface FormData {
  gender: string;
  age: number;
  hypertension: string;
  heartDisease: string;
  everMarried: string;
  workType: string;
  residenceType: string;
  avgGlucoseLevel: number;
  bmi: number;
  smokingStatus: string;
}

export interface PredictionData {
  risk: 'high' | 'medium' | 'low';
  probability: number;
  algorithm: string;
  riskFactors: string[];
  recommendations: string[];
}
