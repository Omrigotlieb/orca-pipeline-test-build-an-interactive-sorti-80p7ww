import { describe, it, expect } from 'vitest';
import {
  generateRandomArray,
  getSpeedDelay,
  getAlgorithmComplexity,
  type AlgorithmName,
} from '../src/visualizer-utils';

// ============================================================
// RANDOM ARRAY GENERATOR
// ============================================================
describe('generateRandomArray', () => {
  it('should generate an array of the requested size', () => {
    const arr = generateRandomArray(25);
    expect(arr).toHaveLength(25);
  });

  it('should generate values between 1 and a reasonable max (e.g. 100)', () => {
    const arr = generateRandomArray(50);
    for (const val of arr) {
      expect(val).toBeGreaterThanOrEqual(1);
      expect(val).toBeLessThanOrEqual(100);
    }
  });

  it('should generate different arrays on successive calls (non-deterministic)', () => {
    const a = generateRandomArray(20);
    const b = generateRandomArray(20);
    // It's astronomically unlikely for two random 20-element arrays to match
    const same = a.every((v, i) => v === b[i]);
    expect(same).toBe(false);
  });

  // --- Edge cases ---
  it('should return an empty array when size is 0', () => {
    const arr = generateRandomArray(0);
    expect(arr).toEqual([]);
  });

  it('should handle the minimum allowed size of 10', () => {
    const arr = generateRandomArray(10);
    expect(arr).toHaveLength(10);
  });

  it('should handle the maximum allowed size of 100', () => {
    const arr = generateRandomArray(100);
    expect(arr).toHaveLength(100);
  });

  // --- Error handling ---
  it('should throw an error when size is negative', () => {
    expect(() => generateRandomArray(-1)).toThrow(/invalid|out of range|negative|size/i);
  });

  it('should throw an error when size exceeds the maximum (>100)', () => {
    expect(() => generateRandomArray(101)).toThrow(/invalid|out of range|exceeds|size/i);
  });
});

// ============================================================
// SPEED DELAY
// ============================================================
describe('getSpeedDelay', () => {
  it('should return the slowest delay for speed "slow"', () => {
    const delay = getSpeedDelay('slow');
    expect(delay).toBeGreaterThanOrEqual(500);
  });

  it('should return a moderate delay for speed "medium"', () => {
    const delay = getSpeedDelay('medium');
    expect(delay).toBeGreaterThanOrEqual(100);
    expect(delay).toBeLessThan(500);
  });

  it('should return the fastest delay for speed "fast"', () => {
    const delay = getSpeedDelay('fast');
    expect(delay).toBeLessThanOrEqual(50);
  });

  it('should return a numeric value for every valid speed', () => {
    for (const speed of ['slow', 'medium', 'fast'] as const) {
      expect(typeof getSpeedDelay(speed)).toBe('number');
    }
  });

  // --- Error handling ---
  it('should throw an error for an invalid speed string', () => {
    // @ts-expect-error testing invalid input
    expect(() => getSpeedDelay('turbo')).toThrow(/invalid|unknown|speed/i);
  });
});

// ============================================================
// ALGORITHM COMPLEXITY
// ============================================================
describe('getAlgorithmComplexity', () => {
  it('should return O(n²) for Bubble Sort', () => {
    const info = getAlgorithmComplexity('bubble');
    expect(info.best).toBe('O(n)');
    expect(info.average).toBe('O(n²)');
    expect(info.worst).toBe('O(n²)');
  });

  it('should return O(n log n) average for Quick Sort', () => {
    const info = getAlgorithmComplexity('quick');
    expect(info.average).toBe('O(n log n)');
    expect(info.worst).toBe('O(n²)');
  });

  it('should return O(n log n) for Merge Sort in all cases', () => {
    const info = getAlgorithmComplexity('merge');
    expect(info.best).toBe('O(n log n)');
    expect(info.average).toBe('O(n log n)');
    expect(info.worst).toBe('O(n log n)');
  });

  it('should return O(n²) worst case for Insertion Sort', () => {
    const info = getAlgorithmComplexity('insertion');
    expect(info.best).toBe('O(n)');
    expect(info.worst).toBe('O(n²)');
  });

  it('should return an object with best, average, and worst fields', () => {
    const algorithms: AlgorithmName[] = ['bubble', 'quick', 'merge', 'insertion'];
    for (const name of algorithms) {
      const info = getAlgorithmComplexity(name);
      expect(info).toHaveProperty('best');
      expect(info).toHaveProperty('average');
      expect(info).toHaveProperty('worst');
    }
  });

  // --- Error handling ---
  it('should throw an error for an unknown algorithm name', () => {
    // @ts-expect-error testing invalid input
    expect(() => getAlgorithmComplexity('bogosort')).toThrow(/invalid|unknown|algorithm/i);
  });
});
