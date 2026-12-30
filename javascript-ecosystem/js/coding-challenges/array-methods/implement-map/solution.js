/**
 * Custom implementation of Array.prototype.map()
 * Creates a new array with the results of calling a callback on every element.
 * 
 * @param {Function} callback - Function to execute on each element
 * @param {*} thisArg - Optional value to use as 'this' when executing callback
 * @returns {Array} A new array with transformed elements
 */
Array.prototype.myMap = function (callback, thisArg) {
  // Store the length of the array
  const length = this.length;
  
  // Create a new array with the same length
  const result = new Array(length);

  // Iterate through each index
  for (let i = 0; i < length; i++) {
    // Check if the index exists in the array (handles sparse arrays)
    if (i in this) {
      // Call the callback with the correct 'this' context
      // Pass: current element, current index, original array
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }

  return result;
};

// Example usage:
console.log([1, 2, 3].myMap(num => num * 2));
// Output: [2, 4, 6]

console.log(['a', 'b', 'c'].myMap((char, index) => char + index));
// Output: ['a0', 'b1', 'c2']

// With thisArg
const multiplier = { factor: 10 };
console.log([1, 2, 3].myMap(function(num) {
  return num * this.factor;
}, multiplier));
// Output: [10, 20, 30]

// Sparse array handling
const sparse = [1, , 3]; // Array with empty slot at index 1
console.log(sparse.myMap(x => x * 2));
// Output: [2, empty, 6]
