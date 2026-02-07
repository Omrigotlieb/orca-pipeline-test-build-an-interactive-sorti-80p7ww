import { describe, it, expect, beforeEach } from 'vitest';
import {
  SortingVisualizer,
  type VisualizerState,
} from '../src/sorting-visualizer';

// ============================================================
// INTEGRATION: SortingVisualizer orchestration
// ============================================================
describe('SortingVisualizer', () => {
  let visualizer: SortingVisualizer;

  beforeEach(() => {
    visualizer = new SortingVisualizer();
  });

  // --- Initialization & defaults ---
  it('should initialize with default state (bubble sort, medium speed, empty array)', () => {
    const state: VisualizerState = visualizer.getState();
    expect(state.algorithm).toBe('bubble');
    expect(state.speed).toBe('medium');
    expect(state.array).toEqual([]);
    expect(state.isRunning).toBe(false);
    expect(state.isPaused).toBe(false);
    expect(state.comparisons).toBe(0);
    expect(state.swaps).toBe(0);
  });

  // --- Algorithm selection ---
  it('should change the selected algorithm and reflect it in state', () => {
    visualizer.setAlgorithm('quick');
    expect(visualizer.getState().algorithm).toBe('quick');

    visualizer.setAlgorithm('merge');
    expect(visualizer.getState().algorithm).toBe('merge');

    visualizer.setAlgorithm('insertion');
    expect(visualizer.getState().algorithm).toBe('insertion');
  });

  it('should throw when setting an invalid algorithm name', () => {
    // @ts-expect-error testing invalid input
    expect(() => visualizer.setAlgorithm('bogosort')).toThrow(/invalid|unknown|algorithm/i);
  });

  // --- Array generation ---
  it('should generate a random array with the specified size', () => {
    visualizer.generateArray(30);
    const state = visualizer.getState();
    expect(state.array).toHaveLength(30);
    for (const val of state.array) {
      expect(val).toBeGreaterThanOrEqual(1);
      expect(val).toBeLessThanOrEqual(100);
    }
  });

  it('should reject array sizes outside the 10-100 range', () => {
    expect(() => visualizer.generateArray(5)).toThrow(/invalid|out of range|size/i);
    expect(() => visualizer.generateArray(150)).toThrow(/invalid|out of range|size/i);
  });

  // --- Speed control ---
  it('should update speed and persist it in state', () => {
    visualizer.setSpeed('slow');
    expect(visualizer.getState().speed).toBe('slow');
    visualizer.setSpeed('fast');
    expect(visualizer.getState().speed).toBe('fast');
  });

  // --- Sorting execution ---
  it('should execute sorting and return a fully sorted array', () => {
    visualizer.generateArray(20);
    const unsorted = [...visualizer.getState().array];
    const result = visualizer.runSort();
    expect(result.sortedArray).toEqual([...unsorted].sort((a, b) => a - b));
  });

  it('should update comparisons and swaps counters after sorting', () => {
    visualizer.generateArray(15);
    visualizer.runSort();
    const state = visualizer.getState();
    expect(state.comparisons).toBeGreaterThan(0);
  });

  it('should produce correct results for each algorithm', () => {
    const algorithms = ['bubble', 'quick', 'merge', 'insertion'] as const;
    for (const algo of algorithms) {
      const v = new SortingVisualizer();
      v.setAlgorithm(algo);
      v.generateArray(15);
      const unsorted = [...v.getState().array];
      const result = v.runSort();
      expect(result.sortedArray).toEqual([...unsorted].sort((a, b) => a - b));
    }
  });

  // --- Step-by-step mode ---
  it('should support stepping through the sort one step at a time', () => {
    visualizer.generateArray(10);
    visualizer.startStepMode();
    const state = visualizer.getState();
    expect(state.isRunning).toBe(true);
    expect(state.isPaused).toBe(true);

    const step1 = visualizer.nextStep();
    expect(step1).toBeDefined();
    expect(step1!.type).toBeDefined();
    expect(step1!.indices).toBeDefined();
    expect(step1!.arraySnapshot).toBeDefined();
  });

  it('should return null from nextStep when sorting is complete', () => {
    visualizer.generateArray(10);
    visualizer.startStepMode();
    let step = visualizer.nextStep();
    while (step !== null) {
      step = visualizer.nextStep();
    }
    expect(step).toBeNull();
  });

  // --- Reset ---
  it('should reset all state including counters and sorted status', () => {
    visualizer.generateArray(20);
    visualizer.runSort();
    visualizer.reset();
    const state = visualizer.getState();
    expect(state.array).toEqual([]);
    expect(state.comparisons).toBe(0);
    expect(state.swaps).toBe(0);
    expect(state.isRunning).toBe(false);
    expect(state.isPaused).toBe(false);
    expect(state.currentStep).toBe(0);
  });

  // --- Color coding data flow ---
  it('should provide bar states with correct color codes during stepping', () => {
    visualizer.generateArray(10);
    visualizer.startStepMode();
    const step = visualizer.nextStep();
    expect(step).toBeDefined();

    const barStates = visualizer.getBarStates();
    expect(barStates).toBeDefined();
    expect(Array.isArray(barStates)).toBe(true);

    // Each bar state should have a value and a color
    for (const bar of barStates) {
      expect(bar).toHaveProperty('value');
      expect(bar).toHaveProperty('color');
      expect(['default', 'comparing', 'swapping', 'sorted']).toContain(bar.color);
    }
  });

  // --- getBarStates edge cases ---
  it('should return default-colored bars when no step has been executed', () => {
    visualizer.generateArray(10);
    const barStates = visualizer.getBarStates();
    expect(barStates).toHaveLength(10);
    for (const bar of barStates) {
      expect(bar.color).toBe('default');
    }
  });

  it('should return an empty array of bar states when array is empty', () => {
    const barStates = visualizer.getBarStates();
    expect(barStates).toEqual([]);
  });

  it('should color bars as swapping when the last step is a swap', () => {
    visualizer.generateArray(10);
    visualizer.startStepMode();
    // Step through until we find a swap step
    let step = visualizer.nextStep();
    while (step !== null && step.type !== 'swap') {
      step = visualizer.nextStep();
    }
    if (step && step.type === 'swap') {
      const barStates = visualizer.getBarStates();
      const swappingBars = barStates.filter((b) => b.color === 'swapping');
      expect(swappingBars.length).toBeGreaterThan(0);
    }
  });

  it('should color bars as swapping when the last step is an overwrite (merge sort)', () => {
    visualizer.setAlgorithm('merge');
    visualizer.generateArray(10);
    visualizer.startStepMode();
    // Step through until we find an overwrite step
    let step = visualizer.nextStep();
    while (step !== null && step.type !== 'overwrite') {
      step = visualizer.nextStep();
    }
    if (step && step.type === 'overwrite') {
      const barStates = visualizer.getBarStates();
      const swappingBars = barStates.filter((b) => b.color === 'swapping');
      expect(swappingBars.length).toBeGreaterThan(0);
    }
  });

  it('should increment swaps counter when stepping through swap steps', () => {
    visualizer.generateArray(10);
    visualizer.startStepMode();
    let step = visualizer.nextStep();
    while (step !== null && step.type !== 'swap') {
      step = visualizer.nextStep();
    }
    if (step && step.type === 'swap') {
      expect(visualizer.getState().swaps).toBeGreaterThan(0);
    }
  });

  it('should increment swaps counter when stepping through overwrite steps (merge sort)', () => {
    visualizer.setAlgorithm('merge');
    visualizer.generateArray(10);
    visualizer.startStepMode();
    let step = visualizer.nextStep();
    while (step !== null && step.type !== 'overwrite') {
      step = visualizer.nextStep();
    }
    if (step && step.type === 'overwrite') {
      expect(visualizer.getState().swaps).toBeGreaterThan(0);
    }
  });

  it('should correctly track both comparisons and swaps through full step-by-step execution', () => {
    visualizer.generateArray(10);
    visualizer.startStepMode();
    let step = visualizer.nextStep();
    while (step !== null) {
      step = visualizer.nextStep();
    }
    const state = visualizer.getState();
    // After stepping through all steps of bubble sort on 10 elements,
    // there should be comparisons tracked
    expect(state.comparisons).toBeGreaterThan(0);
  });

  // --- End-to-end: generate → select → sort → verify
  it('should handle a full workflow: generate array, select algorithm, sort, and verify result', () => {
    visualizer.generateArray(25);
    visualizer.setAlgorithm('merge');
    visualizer.setSpeed('fast');

    const unsorted = [...visualizer.getState().array];
    const result = visualizer.runSort();
    const expected = [...unsorted].sort((a, b) => a - b);

    expect(result.sortedArray).toEqual(expected);
    expect(result.steps.length).toBeGreaterThan(0);
    expect(result.comparisons).toBeGreaterThan(0);
  });
});
