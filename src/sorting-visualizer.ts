import { bubbleSort, quickSort, mergeSort, insertionSort } from './sorting-algorithms';
import type { SortStep, SortResult } from './sorting-algorithms';
import { generateRandomArray } from './visualizer-utils';
import type { AlgorithmName, SpeedSetting } from './visualizer-utils';

/** Represents the visual state of a single bar in the chart. */
export interface BarState {
  value: number;
  color: 'default' | 'comparing' | 'swapping' | 'sorted';
}

/** Represents the full state of the sorting visualizer. */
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

const VALID_ALGORITHMS = new Set<string>(['bubble', 'quick', 'merge', 'insertion']);
const MIN_GENERATE_SIZE = 10;
const MAX_GENERATE_SIZE = 100;

const SORT_FUNCTIONS: Record<AlgorithmName, (arr: number[]) => SortResult> = {
  bubble: bubbleSort,
  quick: quickSort,
  merge: mergeSort,
  insertion: insertionSort,
};

/**
 * Orchestrates sorting algorithm visualization with step-by-step control.
 * Manages state for algorithm selection, speed, array generation, and step playback.
 */
export class SortingVisualizer {
  private algorithm: AlgorithmName = 'bubble';
  private speed: SpeedSetting = 'medium';
  private array: number[] = [];
  private isRunning = false;
  private isPaused = false;
  private comparisons = 0;
  private swaps = 0;
  private currentStep = 0;
  private steps: SortStep[] = [];
  private lastStep: SortStep | null = null;

  /** Returns a snapshot of the current visualizer state. */
  getState(): VisualizerState {
    return {
      algorithm: this.algorithm,
      speed: this.speed,
      array: [...this.array],
      isRunning: this.isRunning,
      isPaused: this.isPaused,
      comparisons: this.comparisons,
      swaps: this.swaps,
      currentStep: this.currentStep,
    };
  }

  /**
   * Sets the active sorting algorithm.
   * @param name - A valid algorithm name.
   * @throws Error if the algorithm name is invalid.
   */
  setAlgorithm(name: AlgorithmName): void {
    if (!VALID_ALGORITHMS.has(name)) {
      throw new Error(`Invalid algorithm: "${name}"`);
    }
    this.algorithm = name;
  }

  /**
   * Sets the playback speed.
   * @param speed - A valid speed setting.
   */
  setSpeed(speed: SpeedSetting): void {
    this.speed = speed;
  }

  /**
   * Generates a random array of the given size for visualization.
   * @param size - Array size (must be between 10 and 100 inclusive).
   * @throws Error if size is outside the valid range.
   */
  generateArray(size: number): void {
    if (size < MIN_GENERATE_SIZE || size > MAX_GENERATE_SIZE) {
      throw new Error(`Invalid size: must be between ${MIN_GENERATE_SIZE} and ${MAX_GENERATE_SIZE}`);
    }
    this.array = generateRandomArray(size);
    this.steps = [];
    this.currentStep = 0;
    this.comparisons = 0;
    this.swaps = 0;
    this.lastStep = null;
  }

  /**
   * Runs the selected sorting algorithm to completion.
   * @returns The complete SortResult with sorted array, steps, and counters.
   */
  runSort(): SortResult {
    const sortFn = SORT_FUNCTIONS[this.algorithm];
    const result = sortFn(this.array);
    this.array = result.sortedArray;
    this.comparisons = result.comparisons;
    this.swaps = result.swaps;
    this.steps = result.steps;
    this.currentStep = result.steps.length;
    this.isRunning = false;
    this.isPaused = false;
    return result;
  }

  /**
   * Enters step-by-step mode: pre-computes all steps and pauses at step 0.
   */
  startStepMode(): void {
    const sortFn = SORT_FUNCTIONS[this.algorithm];
    const result = sortFn(this.array);
    this.steps = result.steps;
    this.currentStep = 0;
    this.comparisons = 0;
    this.swaps = 0;
    this.isRunning = true;
    this.isPaused = true;
    this.lastStep = null;
  }

  /**
   * Advances to the next step in step-by-step mode.
   * @returns The next SortStep, or null if sorting is complete.
   */
  nextStep(): SortStep | null {
    if (this.currentStep >= this.steps.length) {
      this.isRunning = false;
      this.isPaused = false;
      this.lastStep = null;
      return null;
    }

    const step = this.steps[this.currentStep];
    this.currentStep++;
    this.lastStep = step;

    if (step.type === 'compare') {
      this.comparisons++;
    } else if (step.type === 'swap' || step.type === 'overwrite') {
      this.swaps++;
    }

    if (step.arraySnapshot) {
      this.array = [...step.arraySnapshot];
    }

    return step;
  }

  /** Resets all state to defaults (empty array, zero counters). */
  reset(): void {
    this.array = [];
    this.comparisons = 0;
    this.swaps = 0;
    this.isRunning = false;
    this.isPaused = false;
    this.currentStep = 0;
    this.steps = [];
    this.lastStep = null;
  }

  /**
   * Returns the current bar states for visualization, with color coding
   * based on the most recent step.
   * @returns An array of BarState objects.
   */
  getBarStates(): BarState[] {
    const bars: BarState[] = this.array.map((value) => ({
      value,
      color: 'default' as const,
    }));

    if (this.lastStep) {
      const colorMap: Record<string, BarState['color']> = {
        compare: 'comparing',
        swap: 'swapping',
        overwrite: 'swapping',
        sorted: 'sorted',
      };
      const color = colorMap[this.lastStep.type] ?? 'default';

      for (const idx of this.lastStep.indices) {
        if (idx >= 0 && idx < bars.length) {
          bars[idx] = { ...bars[idx], color };
        }
      }
    }

    return bars;
  }
}
