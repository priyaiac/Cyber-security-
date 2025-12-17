export interface AnalysisResult {
  isPhishing: boolean;
  confidenceScore: number;
  riskFactors: string[];
  safeFactors: string[];
  technicalAnalysis: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  fill: string;
}

export enum AppTab {
  LEARN = 'LEARN',
  CODE = 'CODE',
  DEMO = 'DEMO'
}

export interface FeatureExplanation {
  title: string;
  description: string;
  example: string;
  isTechnical: boolean;
}