# Implement Array.prototype.map()

## Problem Statement

Implement your own version of `Array.prototype.map()` as `Array.prototype.myMap()`.

The `map()` method creates a new array populated with the results of calling a provided function on every element in the calling array.

### Signature:

```typescript
Array.prototype.myMap(callback: (element, index, array) => any, thisArg?: any): any[]
```

### Parameters:

- **callback**: Function that is called for every element of the array. It takes three arguments:
  - `element`: The current element being processed
  - `index`: The index of the current element
  - `array`: The array `myMap` was called upon
- **thisArg** (optional): Value to use as `this` when executing the callback

### Return Value:

A new array with each element being the result of the callback function.

### Expected Behavior:

```javascript
[1, 2, 3].myMap(num => num * 2)
// Output: [2, 4, 6]

['a', 'b', 'c'].myMap((char, index) => char + index)
// Output: ['a0', 'b1', 'c2']

// With thisArg
const multiplier = { factor: 10 };
[1, 2, 3].myMap(function(num) {
  return num * this.factor;
}, multiplier);
// Output: [10, 20, 30]
```

### Constraints:

- Must handle sparse arrays correctly (skip empty slots)
- Must pass three arguments to the callback: element, index, array
- Must support the optional `thisArg` parameter
- Should not modify the original array
- Should create a new array of the same length

### Key Concepts Tested:

- **Array manipulation** - Working with arrays and indices
- **Higher-order functions** - Functions that take functions as arguments
- **this binding** - Using `.call()` to set execution context
- **Sparse arrays** - Handling arrays with missing indices
- **Function.prototype.call()** - Explicit this binding
