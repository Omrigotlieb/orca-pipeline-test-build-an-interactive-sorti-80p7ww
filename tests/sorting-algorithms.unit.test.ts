import { describe, it, expect } from 'vitest';
import {
  bubbleSort,
  quickSort,
  mergeSort,
  insertionSort,
  type SortStep,
  type SortResult,
} from '../src/sorting-algorithms';

// ============================================================
// BUBBLE SORT
// ============================================================
describe('bubbleSort', () => {
  // --- Happy path ---
  it('should sort an array of positive integers in ascending order', () => {
    const result: SortResult = bubbleSort([5, 3, 8, 1, 2]);
    expect(result.sortedArray).toEqual([1, 2, 3, 5, 8]);
  });

  it('should return steps that include comparison and swap actions', () => {
    const result: SortResult = bubbleSort([3, 1, 2]);
    expect(result.steps.length).toBeGreaterThan(0);
    const hasCompare = result.steps.some((s: SortStep) => s.type === 'compare');
    const hasSwap = result.steps.some((s: SortStep) => s.type === 'swap');
    expect(hasCompare).toBe(true);
    expect(hasSwap).toBe(true);
  });

  it('should track the total number of comparisons and swaps', () => {
    const result: SortResult = bubbleSort([4, 3, 2, 1]);
    expect(result.comparisons).toBeGreaterThan(0);
    expect(result.swaps).toBeGreaterThan(0);
  });

  // --- Edge cases ---
  it('should return an empty array when given an empty array', () => {
    const result: SortResult = bubbleSort([]);
    expect(result.sortedArray).toEqual([]);
    expect(result.steps).toEqual([]);
    expect(result.comparisons).toBe(0);
    expect(result.swaps).toBe(0);
  });

  it('should handle a single-element array without any steps', () => {
    const result: SortResult = bubbleSort([42]);
    expect(result.sortedArray).toEqual([42]);
    expect(result.steps).toEqual([]);
    expect(result.comparisons).toBe(0);
    expect(result.swaps).toBe(0);
  });

  it('should handle an already-sorted array with zero swaps', () => {
    const result: SortResult = bubbleSort([1, 2, 3, 4, 5]);
    expect(result.sortedArray).toEqual([1, 2, 3, 4, 5]);
    expect(result.swaps).toBe(0);
  });

  it('should handle an array with duplicate values', () => {
    const result: SortResult = bubbleSort([3, 1, 3, 1, 2]);
    expect(result.sortedArray).toEqual([1, 1, 2, 3, 3]);
  });

  it('should handle negative numbers', () => {
    const result: SortResult = bubbleSort([-3, -1, -5, 0, 2]);
    expect(result.sortedArray).toEqual([-5, -3, -1, 0, 2]);
  });

  it('should not mutate the original input array', () => {
    const input = [5, 3, 1];
    const copy = [...input];
    bubbleSort(input);
    expect(input).toEqual(copy);
  });

  it('should record indices in each step for visualization', () => {
    const result: SortResult = bubbleSort([2, 1]);
    for (const step of result.steps) {
      expect(step.indices).toBeDefined();
      expect(step.indices.length).toBeGreaterThanOrEqual(2);
    }
  });
});

// ============================================================
// QUICK SORT
// ============================================================
describe('quickSort', () => {
  it('should sort an array of positive integers in ascending order', () => {
    const result: SortResult = quickSort([5, 3, 8, 1, 2]);
    expect(result.sortedArray).toEqual([1, 2, 3, 5, 8]);
  });

  it('should return steps that include compare actions', () => {
    const result: SortResult = quickSort([3, 1, 2]);
    expect(result.steps.length).toBeGreaterThan(0);
    const hasCompare = result.steps.some((s: SortStep) => s.type === 'compare');
    expect(hasCompare).toBe(true);
  });

  it('should track comparisons and swaps', () => {
    const result: SortResult = quickSort([4, 3, 2, 1]);
    expect(result.comparisons).toBeGreaterThan(0);
  });

  it('should return an empty array when given an empty array', () => {
    const result: SortResult = quickSort([]);
    expect(result.sortedArray).toEqual([]);
    expect(result.steps).toEqual([]);
  });

  it('should handle a single-element array', () => {
    const result: SortResult = quickSort([7]);
    expect(result.sortedArray).toEqual([7]);
  });

  it('should handle an already-sorted array', () => {
    const result: SortResult = quickSort([1, 2, 3, 4, 5]);
    expect(result.sortedArray).toEqual([1, 2, 3, 4, 5]);
  });

  it('should handle an array with duplicate values', () => {
    const result: SortResult = quickSort([4, 2, 4, 1, 2]);
    expect(result.sortedArray).toEqual([1, 2, 2, 4, 4]);
  });

  it('should handle negative numbers', () => {
    const result: SortResult = quickSort([-10, 5, -3, 0]);
    expect(result.sortedArray).toEqual([-10, -3, 0, 5]);
  });

  it('should not mutate the original input array', () => {
    const input = [5, 3, 1];
    const copy = [...input];
    quickSort(input);
    expect(input).toEqual(copy);
  });

  it('should handle a reverse-sorted array (worst case)', () => {
    const result: SortResult = quickSort([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
    expect(result.sortedArray).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });
});

// ============================================================
// MERGE SORT
// ============================================================
describe('mergeSort', () => {
  it('should sort an array of positive integers in ascending order', () => {
    const result: SortResult = mergeSort([5, 3, 8, 1, 2]);
    expect(result.sortedArray).toEqual([1, 2, 3, 5, 8]);
  });

  it('should return steps that include compare actions', () => {
    const result: SortResult = mergeSort([3, 1, 2]);
    expect(result.steps.length).toBeGreaterThan(0);
    const hasCompare = result.steps.some((s: SortStep) => s.type === 'compare');
    expect(hasCompare).toBe(true);
  });

  it('should track comparisons', () => {
    const result: SortResult = mergeSort([4, 3, 2, 1]);
    expect(result.comparisons).toBeGreaterThan(0);
  });

  it('should return an empty array when given an empty array', () => {
    const result: SortResult = mergeSort([]);
    expect(result.sortedArray).toEqual([]);
    expect(result.steps).toEqual([]);
  });

  it('should handle a single-element array', () => {
    const result: SortResult = mergeSort([99]);
    expect(result.sortedArray).toEqual([99]);
  });

  it('should handle an already-sorted array', () => {
    const result: SortResult = mergeSort([1, 2, 3, 4, 5]);
    expect(result.sortedArray).toEqual([1, 2, 3, 4, 5]);
  });

  it('should handle an array with duplicate values', () => {
    const result: SortResult = mergeSort([5, 5, 3, 3, 1]);
    expect(result.sortedArray).toEqual([1, 3, 3, 5, 5]);
  });

  it('should handle negative numbers', () => {
    const result: SortResult = mergeSort([-2, -8, 0, 3]);
    expect(result.sortedArray).toEqual([-8, -2, 0, 3]);
  });

  it('should not mutate the original input array', () => {
    const input = [5, 3, 1];
    const copy = [...input];
    mergeSort(input);
    expect(input).toEqual(copy);
  });

  it('should record an overwrite step type for merge operations', () => {
    const result: SortResult = mergeSort([4, 2, 3, 1]);
    const hasOverwrite = result.steps.some((s: SortStep) => s.type === 'overwrite');
    expect(hasOverwrite).toBe(true);
  });
});

// ============================================================
// INSERTION SORT
// ============================================================
describe('insertionSort', () => {
  it('should sort an array of positive integers in ascending order', () => {
    const result: SortResult = insertionSort([5, 3, 8, 1, 2]);
    expect(result.sortedArray).toEqual([1, 2, 3, 5, 8]);
  });

  it('should return steps that include compare and swap actions', () => {
    const result: SortResult = insertionSort([3, 1, 2]);
    expect(result.steps.length).toBeGreaterThan(0);
    const hasCompare = result.steps.some((s: SortStep) => s.type === 'compare');
    expect(hasCompare).toBe(true);
  });

  it('should track comparisons and swaps', () => {
    const result: SortResult = insertionSort([4, 3, 2, 1]);
    expect(result.comparisons).toBeGreaterThan(0);
    expect(result.swaps).toBeGreaterThan(0);
  });

  it('should return an empty array when given an empty array', () => {
    const result: SortResult = insertionSort([]);
    expect(result.sortedArray).toEqual([]);
    expect(result.steps).toEqual([]);
  });

  it('should handle a single-element array', () => {
    const result: SortResult = insertionSort([1]);
    expect(result.sortedArray).toEqual([1]);
  });

  it('should handle an already-sorted array with zero swaps', () => {
    const result: SortResult = insertionSort([1, 2, 3, 4, 5]);
    expect(result.sortedArray).toEqual([1, 2, 3, 4, 5]);
    expect(result.swaps).toBe(0);
  });

  it('should handle an array with duplicate values', () => {
    const result: SortResult = insertionSort([2, 2, 1, 1, 3]);
    expect(result.sortedArray).toEqual([1, 1, 2, 2, 3]);
  });

  it('should handle negative numbers', () => {
    const result: SortResult = insertionSort([-1, -5, 3, 0]);
    expect(result.sortedArray).toEqual([-5, -1, 0, 3]);
  });

  it('should not mutate the original input array', () => {
    const input = [5, 3, 1];
    const copy = [...input];
    insertionSort(input);
    expect(input).toEqual(copy);
  });

  it('should produce fewer swaps for nearly-sorted arrays', () => {
    const nearlySorted: SortResult = insertionSort([1, 2, 4, 3, 5]);
    const reversed: SortResult = insertionSort([5, 4, 3, 2, 1]);
    expect(nearlySorted.swaps).toBeLessThan(reversed.swaps);
  });
});

// ============================================================
// STEP STRUCTURE VALIDATION (cross-algorithm)
// ============================================================
describe('SortStep structure', () => {
  it('should include arraySnapshot in every step for all algorithms', () => {
    const algorithms = [bubbleSort, quickSort, mergeSort, insertionSort];
    for (const algo of algorithms) {
      const result: SortResult = algo([3, 1, 2]);
      for (const step of result.steps) {
        expect(step.arraySnapshot).toBeDefined();
        expect(Array.isArray(step.arraySnapshot)).toBe(true);
      }
    }
  });

  it('should have a valid type field on every step', () => {
    const validTypes = ['compare', 'swap', 'overwrite', 'sorted'];
    const algorithms = [bubbleSort, quickSort, mergeSort, insertionSort];
    for (const algo of algorithms) {
      const result: SortResult = algo([4, 2, 3, 1]);
      for (const step of result.steps) {
        expect(validTypes).toContain(step.type);
      }
    }
  });
});
