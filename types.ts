
export interface EditedImage {
  id: string;
  url: string;
  timestamp: number;
  operation: string;
}

export interface AppState {
  originalImage: string | null;
  currentImage: string | null;
  history: EditedImage[];
  isProcessing: boolean;
  error: string | null;
}

export type EditOperation = 
  | 'REMOVE_BG' 
  | 'UPSCALE_HD' 
  | 'RETOUCH' 
  | 'BW' 
  | 'VINTAGE' 
  | 'CINEMATIC' 
  | 'VIBRANT';
