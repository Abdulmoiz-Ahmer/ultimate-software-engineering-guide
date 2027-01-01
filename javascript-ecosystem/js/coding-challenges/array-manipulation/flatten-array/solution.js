/**
 * Array Flatten Problem
 * 
 * Flattening an array means removing its nested array structure while keeping 
 * the values in their original order. For example, [1, [2, [3]]] becomes [1, 2, 3].
 * 
 * Task: Implement a function that returns a newly created array with all 
 * subarray elements concatenated recursively into a single level.
 * 
 * @param {Array} value - Nested array to flatten
 * @return {Array} - Flattened single-level array
 */

/**
 * Approach 1: Recursive Solution
 * 
 * Time Complexity: O(n) where n is total number of elements
 * Space Complexity: O(d) where d is the maximum depth (recursion stack)
 */
function flatten(value) {
  const result = [];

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
 * Time Complexity: O(n)
 * Space Complexity: O(n) for the stack in worst case
 */
function flattenIterative(value) {
  const result = [];
  const stack = [...value].reverse();

  while (stack.length > 0) {
    const element = stack.pop();

    if (Array.isArray(element)) {
      stack.push(...[...element].reverse());
    } else {
      result.push(element);
    }
  }

  return result;
}

/**
 * Approach 3: Using reduce
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(d) for recursion stack
 */
function flattenReduce(value) {
  return value.reduce((acc, element) => {
    if (Array.isArray(element)) {
      return acc.concat(flattenReduce(element));
    } else {
      return acc.concat(element);
    }
  }, []);
}

/**
 * Approach 4: Native flat() (ES2019+)
 * 
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function flattenNative(value) {
  return value.flat(Infinity);
}

// Examples
console.log(flatten([1, 2, 3])); // [1, 2, 3]
console.log(flatten([1, [2, 3]])); // [1, 2, 3]
console.log(flatten([[1, 2], [3, 4]])); // [1, 2, 3, 4]
console.log(flatten([1, [2, [3, [4, [5]]]]])); // [1, 2, 3, 4, 5]
console.log(flatten([1, ['a', [true, [{ x: 1 }]]]])); // [1, 'a', true, { x: 1 }]

module.exports = { flatten, flattenIterative, flattenReduce, flattenNative };
