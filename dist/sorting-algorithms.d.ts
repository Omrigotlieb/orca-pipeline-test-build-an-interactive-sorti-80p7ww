export type SortStepType = 'compare' | 'swap' | 'overwrite' | 'sorted';
/** Represents a single step in a sorting algorithm visualization. */
export interface SortStep {
    type: SortStepType;
    indices: number[];
    arraySnapshot: number[];
}
/** Represents the complete result of running a sorting algorithm. */
export interface SortResult {
    sortedArray: number[];
    steps: SortStep[];
    comparisons: number;
    swaps: number;
}
/**
 * Sorts an array using the Bubble Sort algorithm.
 * Records each comparison and swap as a step for visualization.
 * @param arr - The array of numbers to sort. Not mutated.
 * @returns A SortResult containing the sorted array, steps, and counters.
 */
export declare function bubbleSort(arr: number[]): SortResult;
/**
 * Sorts an array using the Quick Sort algorithm (Lomuto partition scheme).
 * Records each comparison and swap as a step for visualization.
 * @param arr - The array of numbers to sort. Not mutated.
 * @returns A SortResult containing the sorted array, steps, and counters.
 */
export declare function quickSort(arr: number[]): SortResult;
/**
 * Sorts an array using the Merge Sort algorithm.
 * Records each comparison and overwrite as a step for visualization.
 * @param arr - The array of numbers to sort. Not mutated.
 * @returns A SortResult containing the sorted array, steps, and counters.
 */
export declare function mergeSort(arr: number[]): SortResult;
/**
 * Sorts an array using the Insertion Sort algorithm.
 * Records each comparison and swap as a step for visualization.
 * @param arr - The array of numbers to sort. Not mutated.
 * @returns A SortResult containing the sorted array, steps, and counters.
 */
export declare function insertionSort(arr: number[]): SortResult;
