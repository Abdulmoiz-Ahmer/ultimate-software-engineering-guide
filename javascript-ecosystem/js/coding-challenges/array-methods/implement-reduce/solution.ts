/**
 * Problem 146: Implement Array.prototype.reduce()
 * 
 * Array.prototype.reduce() is a handy method to process arrays.
 * Could you implement it by yourself?
 * 
 * Example:
 * [1,2,3].myReduce((sum, item) => sum + item) // 6
 * 
 * Requirements:
 * 1. Do not use native Array.prototype.reduce() in your code
 * 2. Your function is only tested against valid array (no array-like objects)
 */

// TypeScript interface declaration (copied from lib.es5.d.ts)
declare interface Array<T> {
  myReduce(
    callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: T[]) => T
  ): T;
  
  myReduce(
    callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: T[]) => T,
    initialValue: T
  ): T;
  
  myReduce<U>(
    callbackfn: (previousValue: U, currentValue: T, currentIndex: number, array: T[]) => U,
    initialValue: U
  ): U;
}

/**
 * Implementation of Array.prototype.reduce()
 * 
 * @param callbackfn - Function to execute on each element
 * @param args - Optional initial value
 * @returns The accumulated result
 * @throws TypeError if array is empty and no initial value is provided
 */
Array.prototype.myReduce = function <T, U>(
  this: T[],
  callbackfn: (
    previousValue: T | U,
    currentValue: T,
    currentIndex: number,
    array: T[]
  ) => T | U,
  ...args: [] | [U]
): T | U {
  // Check if initial value was provided
  const hasInitialValue = args.length > 0;

  // Handle edge case: empty array with no initial value
  if (this.length === 0 && !hasInitialValue) {
    throw new TypeError('Reduce of empty array with no initial value');
  }

  // Determine starting index and initial accumulator value
  let startIndex: number;
  let accumulator: T | U;

  if (hasInitialValue) {
    // If initial value provided, start from index 0
    startIndex = 0;
    accumulator = args[0];
  } else {
    // If no initial value, find first non-empty element
    startIndex = 0;
    
    // Skip sparse array holes to find first valid element
    while (startIndex < this.length && !(startIndex in this)) {
      startIndex++;
    }
    
    // Handle case where array only has empty slots
    if (startIndex >= this.length) {
      throw new TypeError('Reduce of empty array with no initial value');
    }
    
    // Use first valid element as initial accumulator
    accumulator = this[startIndex];
    startIndex++;
  }

  // Iterate through array and apply callback
  for (let i = startIndex; i < this.length; i++) {
    // Skip sparse array holes (empty slots)
    if (i in this) {
      accumulator = callbackfn(accumulator, this[i], i, this);
    }
  }

  return accumulator;
};

// ============================================================================
// EXAMPLES AND TEST CASES
// ============================================================================

// Example 1: Sum of numbers
console.log([1, 2, 3].myReduce((sum, item) => sum + item)); // 6

// Example 2: Sum with initial value
console.log([1, 2, 3].myReduce((sum, item) => sum + item, 0)); // 6

// Example 3: Product of numbers
console.log([1, 2, 3, 4].myReduce((product, item) => product * item)); // 24

// Example 4: Finding maximum
console.log([5, 2, 9, 1].myReduce((max, item) => Math.max(max, item))); // 9

// Example 5: Array to object transformation
const result = ['a', 'b', 'c'].myReduce<Record<string, number>>(
  (obj, item, index) => {
    obj[item] = index;
    return obj;
  },
  {}
);
console.log(result); // { a: 0, b: 1, c: 2 }

// Example 6: Flattening nested arrays
console.log(
  [[1, 2], [3, 4], [5]].myReduce((flat, item) => flat.concat(item), [])
); // [1, 2, 3, 4, 5]

// Example 7: Sparse array handling
const sparse = [1, , 3, , 5];
console.log(sparse.myReduce((sum, item) => sum + item, 0)); // 9 (skips empty slots)

// Example 8: Error case - empty array without initial value
try {
  [].myReduce((sum, item) => sum + item);
} catch (e) {
  console.log(e.message); // "Reduce of empty array with no initial value"
}

// Example 9: Sparse array without initial value
const sparseNoInit = [, , 1, , 2];
console.log(sparseNoInit.myReduce((sum, item) => sum + item)); // 3
