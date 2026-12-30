# Solution: Implement Array.prototype.map()

## Problem Statement

Implement your own version of `Array.prototype.map()` that creates a new array with the results of calling a provided function on every element.

---

## Understanding Array.prototype.map()

The `map()` method is one of the most commonly used array methods in JavaScript. It:

- Creates a **new array** (doesn't modify the original)
- Calls a callback function for each element
- Returns an array of the same length with transformed values
- Handles sparse arrays by preserving empty slots

---

## Solution Breakdown

### Step 1: Get the Array Length

```javascript
const length = this.length;
```

We store the length because:
- The array might be modified during iteration (though it shouldn't be)
- It's a micro-optimization to avoid repeated property access
- `this` refers to the array that `myMap` was called on

---

### Step 2: Create the Result Array

```javascript
const result = new Array(length);
```

Create a new array with the same length as the original. This pre-allocates the array size, which can be more efficient than using `[]` and pushing values.

---

### Step 3: Iterate Through Indices

```javascript
for (let i = 0; i < length; i++) {
```

We use a traditional `for` loop instead of:
- `for...of` - Doesn't give us index access
- `for...in` - Iterates over all enumerable properties, not just indices
- `forEach` - We're implementing the same concept, so we need a lower-level loop

---

### Step 4: Check for Sparse Arrays

```javascript
if (i in this) {
```

This is crucial! The `in` operator checks if a property exists in the object (or its prototype chain).

**Why is this important?**

```javascript
const sparse = [1, , 3]; // Index 1 is empty

// Native map preserves empty slots
sparse.map(x => x * 2); // [2, empty, 6]

// Without the 'in' check:
// result[1] would be callback(undefined, 1, array) = NaN (if multiplying)

// With the 'in' check:
// result[1] remains empty (preserves the hole in the array)
```

**Examples:**

```javascript
console.log(0 in [1, 2, 3]);     // true
console.log(1 in [1, , 3]);      // false (empty slot)
console.log(2 in [1, , 3]);      // true
console.log('length' in [1,2,3]); // true (property exists)
```

---

### Step 5: Call the Callback with Proper Context

```javascript
result[i] = callback.call(thisArg, this[i], i, this);
```

This line does several important things:

**1. Uses `.call()` to set `this` context:**

```javascript
callback.call(thisArg, ...)
```

The `.call()` method allows us to explicitly set what `this` should be inside the callback. This is essential when the callback is a regular function (not an arrow function) that needs access to a specific context.

**2. Passes three arguments to the callback:**

```javascript
callback.call(thisArg, this[i], i, this)
                       ^^^^^^  ^  ^^^^
                       element │  array
                               index
```

Just like the native `map()`, we pass:
- `this[i]` - The current element
- `i` - The current index
- `this` - The original array

**3. Stores the returned value:**

```javascript
result[i] = callback.call(...)
```

Whatever the callback returns becomes the value at index `i` in the new array.

---

### Step 6: Return the New Array

```javascript
return result;
```

Return the new array without modifying the original.

---

## Complete Solution

```javascript
Array.prototype.myMap = function (callback, thisArg) {
  const length = this.length;
  const result = new Array(length);

  for (let i = 0; i < length; i++) {
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }

  return result;
};
```

---

## Understanding `this` Binding with Examples

### Example 1: Arrow Function (No thisArg needed)

```javascript
[1, 2, 3].myMap(num => num * 2)
// Output: [2, 4, 6]
```

Arrow functions don't have their own `this`, so `thisArg` is ignored.

---

### Example 2: Regular Function with thisArg

```javascript
const multiplier = { factor: 10 };

[1, 2, 3].myMap(function(num) {
  return num * this.factor; // 'this' refers to multiplier
}, multiplier);
// Output: [10, 20, 30]
```

The `thisArg` parameter sets `this` inside the callback to `multiplier`.

---

### Example 3: Without thisArg (this is undefined)

```javascript
[1, 2, 3].myMap(function(num) {
  console.log(this); // undefined (in strict mode) or window (non-strict)
  return num * 2;
});
```

If no `thisArg` is provided, `this` is `undefined` in strict mode.

---

## Handling Edge Cases

### Edge Case 1: Sparse Arrays

```javascript
const sparse = [1, , 3];
const doubled = sparse.myMap(x => x * 2);

console.log(doubled);        // [2, empty, 6]
console.log(1 in doubled);   // false (empty slot preserved)
```

The `if (i in this)` check ensures empty slots are **not** processed.

---

### Edge Case 2: Empty Array

```javascript
[].myMap(x => x * 2)
// Output: []
```

Works correctly because the loop never executes.

---

### Edge Case 3: Array with Undefined Values

```javascript
[1, undefined, 3].myMap(x => x === undefined ? 'missing' : x)
// Output: [1, 'missing', 3]
```

`undefined` is a valid value (different from an empty slot), so it's processed.

---

### Edge Case 4: Callback with All Parameters

```javascript
['a', 'b', 'c'].myMap((element, index, array) => {
  return `${element}-${index} of ${array.length}`;
})
// Output: ['a-0 of 3', 'b-1 of 3', 'c-2 of 3']
```

All three parameters are correctly passed.

---

### Edge Case 5: Array-like Objects

This implementation works on the actual array, but native `map` can be used with array-like objects:

```javascript
// Native map with array-like object
const arrayLike = { 0: 'a', 1: 'b', length: 2 };
Array.prototype.map.call(arrayLike, x => x.toUpperCase());
// Output: ['A', 'B']

// Our implementation would work the same way
Array.prototype.myMap.call(arrayLike, x => x.toUpperCase());
// Output: ['A', 'B']
```

---

## Common Mistakes

### ❌ Mistake 1: Modifying the Original Array

```javascript
Array.prototype.myMap = function (callback) {
  for (let i = 0; i < this.length; i++) {
    this[i] = callback(this[i]); // Wrong! Modifies original
  }
  return this;
};
```

`map()` should **never** modify the original array.

---

### ❌ Mistake 2: Not Handling Sparse Arrays

```javascript
Array.prototype.myMap = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result[i] = callback(this[i], i, this); // Processes empty slots!
  }
  return result;
};
```

Without the `in` check, empty slots would be processed as `undefined`.

---

### ❌ Mistake 3: Not Passing All Arguments

```javascript
Array.prototype.myMap = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result[i] = callback(this[i]); // Missing index and array!
  }
  return result;
};
```

The callback should receive element, index, and the array.

---

### ❌ Mistake 4: Ignoring thisArg

```javascript
Array.prototype.myMap = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result[i] = callback(this[i], i, this); // No .call() with thisArg!
  }
  return result;
};
```

Without `.call(thisArg, ...)`, the `this` binding won't work correctly.

---

## Performance Considerations

### Pre-allocation vs Push

```javascript
// Pre-allocation (what we did)
const result = new Array(length);
for (let i = 0; i < length; i++) {
  result[i] = value;
}

// Push method (slower for large arrays)
const result = [];
for (let i = 0; i < length; i++) {
  result.push(value);
}
```

Pre-allocating the array is generally faster because:
- The array doesn't need to be resized during iteration
- Memory is allocated once instead of incrementally

---

## Related Array Methods

This same pattern can be used to implement other array methods:

### filter()

```javascript
Array.prototype.myFilter = function (callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (callback.call(thisArg, this[i], i, this)) {
        result.push(this[i]);
      }
    }
  }
  return result;
};
```

### forEach()

```javascript
Array.prototype.myForEach = function (callback, thisArg) {
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      callback.call(thisArg, this[i], i, this);
    }
  }
  // forEach returns undefined
};
```

### reduce()

```javascript
Array.prototype.myReduce = function (callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;
  
  if (initialValue === undefined) {
    accumulator = this[0];
    startIndex = 1;
  }
  
  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this);
    }
  }
  
  return accumulator;
};
```

---

## Real-World Applications

Understanding how `map()` works helps you:

1. **Write custom transformations** - Create specialized mapping functions
2. **Debug issues** - Understand why sparse arrays behave differently
3. **Interview preparation** - Common question in JavaScript interviews
4. **Framework internals** - Many libraries implement similar patterns
5. **Polyfills** - Write compatibility code for older browsers

---

## Time and Space Complexity

**Time Complexity:** O(n)
- Single pass through the array
- Each callback execution is O(1) (assuming the callback itself is O(1))

**Space Complexity:** O(n)
- Creates a new array of the same length
- No additional space besides the result array

---

## Summary

This implementation demonstrates several advanced JavaScript concepts:

✅ **`this` context** - Using `.call()` to bind context  
✅ **Higher-order functions** - Functions that accept functions  
✅ **Sparse arrays** - Using the `in` operator to handle holes  
✅ **Array manipulation** - Creating and populating arrays efficiently  
✅ **Function signature matching** - Implementing the same interface as native methods

Your solution correctly implements all the key behaviors of `Array.prototype.map()`, making it a great example of understanding JavaScript array methods at a deep level!
