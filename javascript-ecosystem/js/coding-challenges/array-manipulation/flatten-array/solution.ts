/**
 * Array Flatten Problem
 * 
 * Flattening an array means removing its nested array structure while keeping 
 * the values in their original order. For example, [1, [2, [3]]] becomes [1, 2, 3].
 * 
 * This is useful when combining grouped records or collecting results produced 
 * in batches. The arrays may be nested at different depths, and their values 
 * can include numbers, strings, objects, or other data.
 * 
 * Task: Implement a function that returns a newly created array with all 
 * subarray elements concatenated recursively into a single level.
 * 
 * Examples:
 * - flatten([1, 2, 3]) → [1, 2, 3]
 * - flatten([1, [2, 3]]) → [1, 2, 3]
 * - flatten([[1, 2], [3, 4]]) → [1, 2, 3, 4]
 * - flatten([1, [2, [3, [4, [5]]]]]) → [1, 2, 3, 4, 5]
 */

type ArrayValue<T> = T | Array<ArrayValue<T>>;

/**
 * Approach 1: Recursive Solution (Your Original)
 * 
 * This solution uses recursion to flatten nested arrays:
 * - Iterate through each element
 * - If element is an array, recursively flatten it and spread the results
 * - If element is not an array, add it directly
 * 
 * Time Complexity: O(n) where n is total number of elements (including nested)
 * Space Complexity: O(d) where d is the maximum depth (recursion stack)
 * 
 * Pros:
 * - Clean and intuitive
 * - Easy to understand
 * - Handles arbitrary nesting depth
 * 
 * Cons:
 * - Uses recursion (stack space)
 * - Multiple array allocations (spread operator)
 */
export function flatten<T>(value: Array<ArrayValue<T>>): Array<T> {
  const result = new Array<T>();

  for (const element of value) {
    if (Array.isArray(element)) {
      result.push(...flatten(element));
    } else {
      result.push(element);
    }
  }

  return result;
}

/**
 * Approach 2: Iterative with Stack
 * 
 * This solution uses an explicit stack instead of recursion:
 * - Use a stack to track elements to process
 * - Process elements in reverse order to maintain original order
 * - No recursion, so no stack overflow risk
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(n) for the stack in worst case
 */
export function flattenIterative<T>(value: Array<ArrayValue<T>>): Array<T> {
  const result: Array<T> = [];
  const stack: Array<ArrayValue<T>> = [...value].reverse();

  while (stack.length > 0) {
    const element = stack.pop();

    if (Array.isArray(element)) {
      // Push nested array elements in reverse order
      stack.push(...[...element].reverse());
    } else {
      result.push(element as T);
    }
  }

  return result;
}

/**
 * Approach 3: Using reduce
 * 
 * This solution uses Array.reduce for a functional approach:
 * - Accumulate flattened elements
 * - Recursively flatten nested arrays
 * - Concise functional style
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(d) for recursion stack
 */
export function flattenReduce<T>(value: Array<ArrayValue<T>>): Array<T> {
  return value.reduce<Array<T>>((acc, element) => {
    if (Array.isArray(element)) {
      return acc.concat(flattenReduce(element));
    } else {
      return acc.concat(element);
    }
  }, []);
}

/**
 * Approach 4: Generator Function
 * 
 * This solution uses a generator for lazy evaluation:
 * - Yields elements one at a time
 * - Memory efficient for large arrays
 * - Can be consumed incrementally
 * 
 * Time Complexity: O(n) when fully consumed
 * Space Complexity: O(d) for recursion stack
 */
export function* flattenGenerator<T>(
  value: Array<ArrayValue<T>>
): Generator<T, void, unknown> {
  for (const element of value) {
    if (Array.isArray(element)) {
      yield* flattenGenerator(element);
    } else {
      yield element;
    }
  }
}

/**
 * Approach 5: Native flat() (ES2019+)
 * 
 * Modern JavaScript has a built-in flat() method:
 * - Most efficient (native implementation)
 * - Infinity depth flattens all levels
 * - Browser support: ES2019+
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function flattenNative<T>(value: Array<ArrayValue<T>>): Array<T> {
  return value.flat(Infinity) as Array<T>;
}

/**
 * Approach 6: Optimized with concat.apply (Legacy)
 * 
 * Classic approach using Function.prototype.apply:
 * - Works in older JavaScript environments
 * - Only flattens one level by default
 * - Need to recurse for deep flattening
 * 
 * Time Complexity: O(n * d) where d is depth
 * Space Complexity: O(n)
 */
export function flattenLegacy<T>(value: Array<ArrayValue<T>>): Array<T> {
  function flattenOnce(arr: any[]): any[] {
    return [].concat.apply([], arr);
  }

  let result: any = value;
  while (result.some(Array.isArray)) {
    result = flattenOnce(result);
  }

  return result as Array<T>;
}

// ============================================================================
// EXAMPLES AND TEST CASES
// ============================================================================

console.log('=== Array Flatten - Examples ===\n');

// Example 1: Single-level arrays are unaffected
console.log('Example 1 - Single level:');
console.log('Input:', [1, 2, 3]);
console.log('Output:', flatten([1, 2, 3])); // [1, 2, 3]

// Example 2: Simple nesting
console.log('\nExample 2 - Simple nesting:');
console.log('Input:', [1, [2, 3]]);
console.log('Output:', flatten([1, [2, 3]])); // [1, 2, 3]

// Example 3: Multiple nested arrays
console.log('\nExample 3 - Multiple nested arrays:');
console.log('Input:', [[1, 2], [3, 4]]);
console.log('Output:', flatten([[1, 2], [3, 4]])); // [1, 2, 3, 4]

// Example 4: Deep nesting
console.log('\nExample 4 - Deep nesting:');
console.log('Input:', [1, [2, [3, [4, [5]]]]]);
console.log('Output:', flatten([1, [2, [3, [4, [5]]]]])); // [1, 2, 3, 4, 5]

// Example 5: Mixed types
console.log('\nExample 5 - Mixed types:');
const mixed = [1, ['a', [true, [{ x: 1 }, [null]]]]];
console.log('Input:', JSON.stringify(mixed));
console.log('Output:', flatten(mixed));

// Example 6: Empty arrays
console.log('\nExample 6 - Empty arrays:');
console.log('Input:', [1, [], [2, []], 3]);
console.log('Output:', flatten([1, [], [2, []], 3])); // [1, 2, 3]

// Example 7: Complex structure
console.log('\nExample 7 - Complex structure:');
const complex = [
  [1, 2],
  [3, [4, 5]],
  [[6], [7, [8, 9]]],
];
console.log('Input:', JSON.stringify(complex));
console.log('Output:', flatten(complex));

// Compare all approaches
console.log('\n=== Comparing All Approaches ===\n');

const testInput = [1, [2, [3, [4, [5]]]], [6, 7], [[8]], 9];
console.log('Input:', JSON.stringify(testInput));

console.log('\nRecursive:', flatten(testInput));
console.log('Iterative:', flattenIterative(testInput));
console.log('Reduce:', flattenReduce(testInput));
console.log('Generator:', Array.from(flattenGenerator(testInput)));
console.log('Native flat():', flattenNative(testInput));
console.log('Legacy:', flattenLegacy(testInput));

// Generator example - lazy evaluation
console.log('\n=== Generator Lazy Evaluation ===\n');
const gen = flattenGenerator([1, [2, [3, 4]], 5]);
console.log('First element:', gen.next().value);
console.log('Second element:', gen.next().value);
console.log('Remaining:', Array.from(gen));

// Performance comparison
console.log('\n=== Performance Comparison ===\n');

function benchmark(name: string, fn: Function, input: any) {
  const start = performance.now();
  const iterations = 10000;
  
  for (let i = 0; i < iterations; i++) {
    fn(input);
  }
  
  const end = performance.now();
  const avg = (end - start) / iterations;
  console.log(`${name.padEnd(20)} ${avg.toFixed(6)}ms per operation`);
}

const benchmarkInput = [
  [1, 2, 3],
  [4, [5, 6]],
  [[7, 8], [9, [10, 11]]],
  [12, [13, [14, [15]]]],
];

benchmark('Recursive', flatten, benchmarkInput);
benchmark('Iterative', flattenIterative, benchmarkInput);
benchmark('Reduce', flattenReduce, benchmarkInput);
benchmark('Native flat()', flattenNative, benchmarkInput);
benchmark('Legacy', flattenLegacy, benchmarkInput);

// Export default
export default flatten;
