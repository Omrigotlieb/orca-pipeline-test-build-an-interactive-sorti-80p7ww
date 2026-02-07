export type AlgorithmName = 'bubble' | 'quick' | 'merge' | 'insertion';
export type SpeedSetting = 'slow' | 'medium' | 'fast';

/** Time complexity information for a sorting algorithm. */
export interface ComplexityInfo {
  best: string;
  average: string;
  worst: string;
}

const MIN_ARRAY_SIZE = 0;
const MAX_ARRAY_SIZE = 100;
const MIN_VALUE = 1;
const MAX_VALUE = 100;

const SPEED_DELAYS: Record<SpeedSetting, number> = {
  slow: 500,
  medium: 200,
  fast: 10,
};

const COMPLEXITY_MAP: Record<AlgorithmName, ComplexityInfo> = {
  bubble: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
  quick: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
  merge: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
  insertion: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
};

const VALID_ALGORITHMS = new Set<string>(['bubble', 'quick', 'merge', 'insertion']);
const VALID_SPEEDS = new Set<string>(['slow', 'medium', 'fast']);

/**
 * Generates a random array of integers for sorting visualization.
 * @param size - The number of elements (0 to 100).
 * @returns An array of random integers between 1 and 100.
 * @throws Error if size is negative or exceeds 100.
 */
export function generateRandomArray(size: number): number[] {
  if (size < MIN_ARRAY_SIZE) {
    throw new Error(`Invalid size: size must not be negative`);
  }
  if (size > MAX_ARRAY_SIZE) {
    throw new Error(`Invalid size: size exceeds maximum of ${MAX_ARRAY_SIZE}`);
  }

  const result: number[] = [];
  for (let i = 0; i < size; i++) {
    result.push(Math.floor(Math.random() * (MAX_VALUE - MIN_VALUE + 1)) + MIN_VALUE);
  }
  return result;
}

/**
 * Returns the delay in milliseconds for a given speed setting.
 * @param speed - The speed setting ('slow', 'medium', or 'fast').
 * @returns The delay in milliseconds.
 * @throws Error if speed is not a valid setting.
 */
export function getSpeedDelay(speed: SpeedSetting): number {
  if (!VALID_SPEEDS.has(speed)) {
    throw new Error(`Invalid speed: "${speed}"`);
  }
  return SPEED_DELAYS[speed];
}

/**
 * Returns time complexity information for a given sorting algorithm.
 * @param name - The algorithm name ('bubble', 'quick', 'merge', or 'insertion').
 * @returns A ComplexityInfo object with best, average, and worst case complexities.
 * @throws Error if name is not a recognized algorithm.
 */
export function getAlgorithmComplexity(name: AlgorithmName): ComplexityInfo {
  if (!VALID_ALGORITHMS.has(name)) {
    throw new Error(`Unknown algorithm: "${name}"`);
  }
  return { ...COMPLEXITY_MAP[name] };
}
