export type SortStepType = 'compare' | 'swap' | 'overwrite' | 'sorted';

export interface SortStep {
  type: SortStepType;
  indices: number[];
  arraySnapshot: number[];
}

export interface SortResult {
  sortedArray: number[];
  steps: SortStep[];
  comparisons: number;
  swaps: number;
}

export function bubbleSort(_arr: number[]): SortResult {
  throw new Error('Not implemented');
}

export function quickSort(_arr: number[]): SortResult {
  throw new Error('Not implemented');
}

export function mergeSort(_arr: number[]): SortResult {
  throw new Error('Not implemented');
}

export function insertionSort(_arr: number[]): SortResult {
  throw new Error('Not implemented');
}
