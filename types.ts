export interface MemoryData {
  encryptedContent: string;
  timestamp: number;
}

export enum AppMode {
  IDLE = 'IDLE',       // Staring at the liquid
  CREATE = 'CREATE',   // Inputting memory
  UNLOCK = 'UNLOCK',   // Prompt for key (from link)
  VIEW = 'VIEW'        // Reading memory
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}
