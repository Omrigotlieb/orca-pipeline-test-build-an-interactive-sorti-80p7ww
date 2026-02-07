export type AlgorithmName = 'bubble' | 'quick' | 'merge' | 'insertion';
export type SpeedSetting = 'slow' | 'medium' | 'fast';
/** Time complexity information for a sorting algorithm. */
export interface ComplexityInfo {
    best: string;
    average: string;
    worst: string;
}
/**
 * Generates a random array of integers for sorting visualization.
 * @param size - The number of elements (0 to 100).
 * @returns An array of random integers between 1 and 100.
 * @throws Error if size is negative or exceeds 100.
 */
export declare function generateRandomArray(size: number): number[];
/**
 * Returns the delay in milliseconds for a given speed setting.
 * @param speed - The speed setting ('slow', 'medium', or 'fast').
 * @returns The delay in milliseconds.
 * @throws Error if speed is not a valid setting.
 */
export declare function getSpeedDelay(speed: SpeedSetting): number;
/**
 * Returns time complexity information for a given sorting algorithm.
 * @param name - The algorithm name ('bubble', 'quick', 'merge', or 'insertion').
 * @returns A ComplexityInfo object with best, average, and worst case complexities.
 * @throws Error if name is not a recognized algorithm.
 */
export declare function getAlgorithmComplexity(name: AlgorithmName): ComplexityInfo;
