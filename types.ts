
export enum AppState {
  INTRO = 'INTRO',
  HOME = 'HOME',
  PROTOCOL_OBLITERATION = 'PROTOCOL_OBLITERATION',
  PROTOCOL_GACOR = 'PROTOCOL_GACOR',
  GAME_COLLECTION = 'GAME_COLLECTION',
  CHAT_MIKU = 'CHAT_MIKU'
}

export interface GeneratorConfig {
  intensity: number;
  type?: 'zws' | 'vortex' | 'combining';
}

// Unicode Constants
export const ZWS = '\u200B';
export const RLO = '\u202E';
export const LRO = '\u202D';
export const PDF = '\u202C';
export const COMBINING_ACUTE = '\u0301';

// Global overrides to prevent TS/Runtime errors with process.env
declare global {
  interface Window {
    process?: {
      env?: {
        API_KEY?: string;
        [key: string]: any;
      };
    };
  }
}

// Ensure process is recognized as a variable
declare var process: {
  env: {
    API_KEY?: string;
    [key: string]: any;
  };
};