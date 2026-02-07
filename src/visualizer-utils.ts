export type AlgorithmName = 'bubble' | 'quick' | 'merge' | 'insertion';
export type SpeedSetting = 'slow' | 'medium' | 'fast';

export interface ComplexityInfo {
  best: string;
  average: string;
  worst: string;
}

export function generateRandomArray(_size: number): number[] {
  throw new Error('Not implemented');
}

export function getSpeedDelay(_speed: SpeedSetting): number {
  throw new Error('Not implemented');
}

export function getAlgorithmComplexity(_name: AlgorithmName): ComplexityInfo {
  throw new Error('Not implemented');
}
