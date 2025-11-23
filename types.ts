export enum AppStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface ImageData {
  base64: string;
  mimeType: string;
}

export interface GenerationResult {
  image: ImageData | null;
  text: string | null;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  prompt: string;
  sourceImage?: ImageData;
  resultImage: ImageData;
}