import type { SortStep, SortResult } from './sorting-algorithms';
import type { AlgorithmName, SpeedSetting } from './visualizer-utils';

export interface BarState {
  value: number;
  color: 'default' | 'comparing' | 'swapping' | 'sorted';
}

export interface VisualizerState {
  algorithm: AlgorithmName;
  speed: SpeedSetting;
  array: number[];
  isRunning: boolean;
  isPaused: boolean;
  comparisons: number;
  swaps: number;
  currentStep: number;
}

export class SortingVisualizer {
  getState(): VisualizerState {
    throw new Error('Not implemented');
  }

  setAlgorithm(_name: AlgorithmName): void {
    throw new Error('Not implemented');
  }

  setSpeed(_speed: SpeedSetting): void {
    throw new Error('Not implemented');
  }

  generateArray(_size: number): void {
    throw new Error('Not implemented');
  }

  runSort(): SortResult {
    throw new Error('Not implemented');
  }

  startStepMode(): void {
    throw new Error('Not implemented');
  }

  nextStep(): SortStep | null {
    throw new Error('Not implemented');
  }

  reset(): void {
    throw new Error('Not implemented');
  }

  getBarStates(): BarState[] {
    throw new Error('Not implemented');
  }
}
