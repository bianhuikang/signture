export interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title?: string;
}

export interface VerificationResult {
  success: boolean;
  score: number;
  message: string;
}

export interface SignatureFeatures {
  strokeSpeed: number;
  strokePressure: number;
  strokeOrder: number;
  signDuration: number;
}

export interface VerificationRecord {
  id: string;
  time: string;
  success: boolean;
}

export type VerificationMode = 'dynamic' | 'static' | 'hybrid';

export interface Point {
  x: number;
  y: number;
  time: number;
  pressure?: number;
}

export interface Stroke {
  points: Point[];
}
