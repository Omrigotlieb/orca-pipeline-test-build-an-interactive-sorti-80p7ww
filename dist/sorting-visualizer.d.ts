import type { SortStep, SortResult } from './sorting-algorithms';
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
/**
 * Orchestrates sorting algorithm visualization with step-by-step control.
 * Manages state for algorithm selection, speed, array generation, and step playback.
 */
export declare class SortingVisualizer {
    private algorithm;
    private speed;
    private array;
    private isRunning;
    private isPaused;
    private comparisons;
    private swaps;
    private currentStep;
    private steps;
    private lastStep;
    /** Returns a snapshot of the current visualizer state. */
    getState(): VisualizerState;
    /**
     * Sets the active sorting algorithm.
     * @param name - A valid algorithm name.
     * @throws Error if the algorithm name is invalid.
     */
    setAlgorithm(name: AlgorithmName): void;
    /**
     * Sets the playback speed.
     * @param speed - A valid speed setting.
     */
    setSpeed(speed: SpeedSetting): void;
    /**
     * Generates a random array of the given size for visualization.
     * @param size - Array size (must be between 10 and 100 inclusive).
     * @throws Error if size is outside the valid range.
     */
    generateArray(size: number): void;
    /**
     * Runs the selected sorting algorithm to completion.
     * @returns The complete SortResult with sorted array, steps, and counters.
     */
    runSort(): SortResult;
    /**
     * Enters step-by-step mode: pre-computes all steps and pauses at step 0.
     */
    startStepMode(): void;
    /**
     * Advances to the next step in step-by-step mode.
     * @returns The next SortStep, or null if sorting is complete.
     */
    nextStep(): SortStep | null;
    /** Resets all state to defaults (empty array, zero counters). */
    reset(): void;
    /**
     * Returns the current bar states for visualization, with color coding
     * based on the most recent step.
     * @returns An array of BarState objects.
     */
    getBarStates(): BarState[];
}
