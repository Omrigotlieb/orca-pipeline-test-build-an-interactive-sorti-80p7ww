/**
 * Sorts an array using the Bubble Sort algorithm.
 * Records each comparison and swap as a step for visualization.
 * @param arr - The array of numbers to sort. Not mutated.
 * @returns A SortResult containing the sorted array, steps, and counters.
 */
export function bubbleSort(arr) {
    const array = [...arr];
    const steps = [];
    let comparisons = 0;
    let swaps = 0;
    if (array.length <= 1) {
        return { sortedArray: array, steps, comparisons, swaps };
    }
    for (let i = 0; i < array.length - 1; i++) {
        for (let j = 0; j < array.length - 1 - i; j++) {
            comparisons++;
            steps.push({
                type: 'compare',
                indices: [j, j + 1],
                arraySnapshot: [...array],
            });
            if (array[j] > array[j + 1]) {
                const temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
                swaps++;
                steps.push({
                    type: 'swap',
                    indices: [j, j + 1],
                    arraySnapshot: [...array],
                });
            }
        }
    }
    return { sortedArray: array, steps, comparisons, swaps };
}
/**
 * Sorts an array using the Quick Sort algorithm (Lomuto partition scheme).
 * Records each comparison and swap as a step for visualization.
 * @param arr - The array of numbers to sort. Not mutated.
 * @returns A SortResult containing the sorted array, steps, and counters.
 */
export function quickSort(arr) {
    const array = [...arr];
    const steps = [];
    let comparisons = 0;
    let swaps = 0;
    if (array.length <= 1) {
        return { sortedArray: array, steps, comparisons, swaps };
    }
    function partition(low, high) {
        const pivot = array[high];
        let i = low - 1;
        for (let j = low; j < high; j++) {
            comparisons++;
            steps.push({
                type: 'compare',
                indices: [j, high],
                arraySnapshot: [...array],
            });
            if (array[j] <= pivot) {
                i++;
                if (i !== j) {
                    const temp = array[i];
                    array[i] = array[j];
                    array[j] = temp;
                    swaps++;
                    steps.push({
                        type: 'swap',
                        indices: [i, j],
                        arraySnapshot: [...array],
                    });
                }
            }
        }
        if (i + 1 !== high) {
            const temp = array[i + 1];
            array[i + 1] = array[high];
            array[high] = temp;
            swaps++;
            steps.push({
                type: 'swap',
                indices: [i + 1, high],
                arraySnapshot: [...array],
            });
        }
        return i + 1;
    }
    function sort(low, high) {
        if (low < high) {
            const pivotIndex = partition(low, high);
            sort(low, pivotIndex - 1);
            sort(pivotIndex + 1, high);
        }
    }
    sort(0, array.length - 1);
    return { sortedArray: array, steps, comparisons, swaps };
}
/**
 * Sorts an array using the Merge Sort algorithm.
 * Records each comparison and overwrite as a step for visualization.
 * @param arr - The array of numbers to sort. Not mutated.
 * @returns A SortResult containing the sorted array, steps, and counters.
 */
export function mergeSort(arr) {
    const array = [...arr];
    const steps = [];
    let comparisons = 0;
    let swaps = 0;
    if (array.length <= 1) {
        return { sortedArray: array, steps, comparisons, swaps };
    }
    function merge(left, mid, right) {
        const leftArr = array.slice(left, mid + 1);
        const rightArr = array.slice(mid + 1, right + 1);
        let i = 0;
        let j = 0;
        let k = left;
        while (i < leftArr.length && j < rightArr.length) {
            comparisons++;
            steps.push({
                type: 'compare',
                indices: [left + i, mid + 1 + j],
                arraySnapshot: [...array],
            });
            if (leftArr[i] <= rightArr[j]) {
                array[k] = leftArr[i];
                i++;
            }
            else {
                array[k] = rightArr[j];
                j++;
            }
            swaps++;
            steps.push({
                type: 'overwrite',
                indices: [k, left + i + mid + 1 + j - left],
                arraySnapshot: [...array],
            });
            k++;
        }
        while (i < leftArr.length) {
            array[k] = leftArr[i];
            swaps++;
            steps.push({
                type: 'overwrite',
                indices: [k, left + i],
                arraySnapshot: [...array],
            });
            i++;
            k++;
        }
        while (j < rightArr.length) {
            array[k] = rightArr[j];
            swaps++;
            steps.push({
                type: 'overwrite',
                indices: [k, mid + 1 + j],
                arraySnapshot: [...array],
            });
            j++;
            k++;
        }
    }
    function sort(left, right) {
        if (left < right) {
            const mid = Math.floor((left + right) / 2);
            sort(left, mid);
            sort(mid + 1, right);
            merge(left, mid, right);
        }
    }
    sort(0, array.length - 1);
    return { sortedArray: array, steps, comparisons, swaps };
}
/**
 * Sorts an array using the Insertion Sort algorithm.
 * Records each comparison and swap as a step for visualization.
 * @param arr - The array of numbers to sort. Not mutated.
 * @returns A SortResult containing the sorted array, steps, and counters.
 */
export function insertionSort(arr) {
    const array = [...arr];
    const steps = [];
    let comparisons = 0;
    let swaps = 0;
    if (array.length <= 1) {
        return { sortedArray: array, steps, comparisons, swaps };
    }
    for (let i = 1; i < array.length; i++) {
        let j = i;
        while (j > 0) {
            comparisons++;
            steps.push({
                type: 'compare',
                indices: [j - 1, j],
                arraySnapshot: [...array],
            });
            if (array[j - 1] > array[j]) {
                const temp = array[j - 1];
                array[j - 1] = array[j];
                array[j] = temp;
                swaps++;
                steps.push({
                    type: 'swap',
                    indices: [j - 1, j],
                    arraySnapshot: [...array],
                });
                j--;
            }
            else {
                break;
            }
        }
    }
    return { sortedArray: array, steps, comparisons, swaps };
}
