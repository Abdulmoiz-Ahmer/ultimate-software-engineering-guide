# Solution: Implement Array.prototype.reduce()

## Problem Statement

Implement your own version of `Array.prototype.reduce()` that reduces an array to a single value by executing a callback function on each element.

**Example:**
```typescript
[1, 2, 3].myReduce((sum, item) => sum + item) // 6
```

---

## Understanding Array.prototype.reduce()

The `reduce()` method is one of the most powerful array methods in JavaScript. It:

- Executes a **reducer function** on each element of the array
- Passes the return value from one iteration to the next
- Returns a **single accumulated result**
- Can optionally take an **initial value**
- Handles sparse arrays by skipping empty slots
- Throws an error if the array is empty and no initial value is provided

---

## Key Improvements in the Solution

### 1. Proper Sparse Array Handling Without Initial Value

**Original Issue:**
```typescript
// Your original code
const startIndex = initialValue ? 0 : 1;
let accumulator = (initialValue ? args[0] : this[0]) as T | U;
```

**Problem:** If the first element is an empty slot in a sparse array, `this[0]` would be `undefined`, not the actual first valid element.

**Fixed Version:**
```typescript
if (hasInitialValue) {
  startIndex = 0;
  accumulator = args[0];
} else {
  // Find first non-empty element
  startIndex = 0;
  while (startIndex < this.length && !(startIndex in this)) {
    startIndex++;
  }
  
  if (startIndex >= this.length) {
    throw new TypeError('Reduce of empty array with no initial value');
  }
  
  accumulator = this[startIndex];
  startIndex++;
}
```

**Why this matters:**
```typescript
const sparse = [, , 1, 2, 3];

// Native reduce behavior
sparse.reduce((sum, item) => sum + item) // 6 (uses 1 as initial, not undefined)

// Your original would have done: undefined + 2 + 3 = NaN
// Fixed version: 1 + 2 + 3 = 6 ✓
```

---

### 2. Better Initial Value Detection

**Original:**
```typescript
const initialValue = args.length > 0;
```

**Issue:** Variable name `initialValue` suggests it holds the value, but it's actually a boolean.

**Improved:**
```typescript
const hasInitialValue = args.length > 0;
```

This makes the code more readable and self-documenting.

---

### 3. Handling Edge Case: Array with Only Empty Slots

**New Check:**
```typescript
if (startIndex >= this.length) {
  throw new TypeError('Reduce of empty array with no initial value');
}
```

**Why needed:**
```typescript
const allEmpty = [, , , ,];

// Without this check
allEmpty.myReduce((sum, item) => sum + item)
// accumulator would be undefined, then try to process... incorrect behavior

// With check: throws proper error ✓
```

---

## Complete Solution Breakdown

### Step 1: Type Declarations

```typescript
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
```

**Three overload signatures:**
1. No initial value - accumulator and elements are same type
2. Initial value of same type as array elements
3. Initial value of different type (generic `U`)

---

### Step 2: Check for Initial Value

```typescript
const hasInitialValue = args.length > 0;
```

Using `args.length` is better than checking `args[0] !== undefined` because:
- `undefined` is a valid initial value
- Distinguishes between `reduce(fn)` and `reduce(fn, undefined)`

---

### Step 3: Validate Empty Array

```typescript
if (this.length === 0 && !hasInitialValue) {
  throw new TypeError('Reduce of empty array with no initial value');
}
```

This matches native behavior:
```typescript
[].reduce((a, b) => a + b) // TypeError ✓
[].reduce((a, b) => a + b, 0) // 0 ✓
```

---

### Step 4: Initialize Accumulator and Start Index

```typescript
let startIndex: number;
let accumulator: T | U;

if (hasInitialValue) {
  startIndex = 0;
  accumulator = args[0];
} else {
  // Find first non-empty element
  startIndex = 0;
  while (startIndex < this.length && !(startIndex in this)) {
    startIndex++;
  }
  
  if (startIndex >= this.length) {
    throw new TypeError('Reduce of empty array with no initial value');
  }
  
  accumulator = this[startIndex];
  startIndex++;
}
```

**Key points:**
- With initial value: start at index 0, use provided value
- Without initial value: find first valid element, use it as accumulator, start from next

---

### Step 5: Iterate and Reduce

```typescript
for (let i = startIndex; i < this.length; i++) {
  if (i in this) {
    accumulator = callbackfn(accumulator, this[i], i, this);
  }
}
```

**Why `if (i in this)`?**
Preserves native reduce behavior with sparse arrays:

```typescript
const sparse = [1, , 3, , 5];

// Native reduce
sparse.reduce((sum, x) => {
  console.log(x);
  return sum + x;
}, 0);
// Logs: 1, 3, 5 (skips empty slots)
// Returns: 9

// Without 'in' check, would log: 1, undefined, 3, undefined, 5
```

---

## Understanding the Callback Parameters

```typescript
callbackfn(accumulator, this[i], i, this)
           ^^^^^^^^^^^  ^^^^^^^  ^  ^^^^
           previous     current  │  array
           value        value    index
```

1. **accumulator** (previousValue) - The accumulated result from previous iterations
2. **currentValue** - The current element being processed
3. **currentIndex** - The index of the current element
4. **array** - The array reduce was called upon

---

## Common Use Cases

### 1. Sum/Product

```typescript
[1, 2, 3, 4].myReduce((sum, num) => sum + num) // 10
[1, 2, 3, 4].myReduce((product, num) => product * num) // 24
```

---

### 2. Finding Min/Max

```typescript
[5, 2, 9, 1, 7].myReduce((max, num) => Math.max(max, num)) // 9
[5, 2, 9, 1, 7].myReduce((min, num) => Math.min(min, num)) // 1
```

---

### 3. Array to Object

```typescript
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' }
];

const usersById = users.myReduce<Record<number, { id: number; name: string }>>(
  (acc, user) => {
    acc[user.id] = user;
    return acc;
  },
  {}
);
// { 1: { id: 1, name: 'Alice' }, 2: { ... }, 3: { ... } }
```

---

### 4. Flattening Arrays

```typescript
[[1, 2], [3, 4], [5]].myReduce((flat, arr) => flat.concat(arr), [])
// [1, 2, 3, 4, 5]
```

---

### 5. Counting Occurrences

```typescript
['a', 'b', 'a', 'c', 'b', 'a'].myReduce<Record<string, number>>(
  (counts, letter) => {
    counts[letter] = (counts[letter] || 0) + 1;
    return counts;
  },
  {}
)
// { a: 3, b: 2, c: 1 }
```

---

### 6. Grouping Data

```typescript
const people = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Charlie', age: 25 }
];

const byAge = people.myReduce<Record<number, typeof people>>(
  (groups, person) => {
    const age = person.age;
    if (!groups[age]) groups[age] = [];
    groups[age].push(person);
    return groups;
  },
  {}
);
// { 25: [{ name: 'Alice', ... }, { name: 'Charlie', ... }], 30: [{ name: 'Bob', ... }] }
```

---

### 7. Chaining Operations (Functional Pipeline)

```typescript
const result = [1, 2, 3, 4, 5].myReduce(
  (acc, num) => {
    // Filter: only even numbers
    if (num % 2 === 0) {
      // Map: square the number
      acc.push(num * num);
    }
    return acc;
  },
  [] as number[]
);
// [4, 16]
```

---

## Edge Cases Handled

### Edge Case 1: Empty Array with Initial Value

```typescript
[].myReduce((sum, num) => sum + num, 0) // 0 ✓
```

---

### Edge Case 2: Empty Array without Initial Value

```typescript
try {
  [].myReduce((sum, num) => sum + num);
} catch (e) {
  console.log(e.message); // "Reduce of empty array with no initial value" ✓
}
```

---

### Edge Case 3: Single Element with Initial Value

```typescript
[5].myReduce((sum, num) => sum + num, 10) // 15 ✓
```

---

### Edge Case 4: Single Element without Initial Value

```typescript
[5].myReduce((sum, num) => sum + num) // 5 ✓
// Callback never called - returns the only element
```

---

### Edge Case 5: Sparse Array with Initial Value

```typescript
[1, , 3, , 5].myReduce((sum, num) => sum + num, 0) // 9 ✓
// Skips empty slots
```

---

### Edge Case 6: Sparse Array without Initial Value

```typescript
[, , 1, , 2, 3].myReduce((sum, num) => sum + num) // 6 ✓
// Uses first valid element (1) as initial accumulator
```

---

### Edge Case 7: Array with Only Empty Slots

```typescript
try {
  [, , , ,].myReduce((sum, num) => sum + num);
} catch (e) {
  console.log(e.message); // "Reduce of empty array with no initial value" ✓
}
```

---

### Edge Case 8: Undefined as Initial Value

```typescript
[1, 2, 3].myReduce((acc, num) => (acc ?? 0) + num, undefined) // 6 ✓
// undefined is a valid initial value
```

---

## Common Mistakes to Avoid

### ❌ Mistake 1: Not Handling Sparse Arrays Properly

```typescript
// Wrong
let accumulator = this[0]; // Might be undefined for sparse array

// Right
while (startIndex < this.length && !(startIndex in this)) {
  startIndex++;
}
accumulator = this[startIndex];
```

---

### ❌ Mistake 2: Not Checking for Empty Array Case

```typescript
// Wrong - no validation
let accumulator = this[0];

// Right
if (this.length === 0 && !hasInitialValue) {
  throw new TypeError('Reduce of empty array with no initial value');
}
```

---

### ❌ Mistake 3: Processing Empty Slots

```typescript
// Wrong - processes undefined for empty slots
for (let i = startIndex; i < this.length; i++) {
  accumulator = callbackfn(accumulator, this[i], i, this);
}

// Right - skips empty slots
for (let i = startIndex; i < this.length; i++) {
  if (i in this) {
    accumulator = callbackfn(accumulator, this[i], i, this);
  }
}
```

---

### ❌ Mistake 4: Incorrect Initial Value Detection

```typescript
// Wrong - undefined is a valid initial value
const hasInitialValue = args[0] !== undefined;

// Right
const hasInitialValue = args.length > 0;
```

---

## Comparison with Other Array Methods

| Method | Returns | Use Case |
|--------|---------|----------|
| `map()` | New array (same length) | Transform each element |
| `filter()` | New array (≤ length) | Select elements |
| `find()` | Single element or undefined | Find first match |
| `reduce()` | Any type | Accumulate to single value |
| `forEach()` | undefined | Side effects only |

---

## Performance Considerations

**Time Complexity:** O(n)
- Single pass through the array
- Each callback execution is O(1)

**Space Complexity:** O(1)
- Only stores accumulator variable
- No additional arrays created
- In-place accumulation

**When to use reduce vs alternatives:**

```typescript
// ✓ Good use of reduce
const sum = arr.reduce((acc, num) => acc + num, 0);

// ❌ Unnecessary reduce (use map instead)
const doubled = arr.reduce((acc, num) => [...acc, num * 2], []);
// Better:
const doubled = arr.map(num => num * 2);

// ❌ Unnecessary reduce (use filter instead)
const evens = arr.reduce((acc, num) => num % 2 === 0 ? [...acc, num] : acc, []);
// Better:
const evens = arr.filter(num => num % 2 === 0);
```

---

## Related Methods You Can Implement

### reduceRight()

Same as reduce but iterates from right to left:

```typescript
Array.prototype.myReduceRight = function <T, U>(
  this: T[],
  callbackfn: (previousValue: T | U, currentValue: T, currentIndex: number, array: T[]) => T | U,
  ...args: [] | [U]
): T | U {
  const hasInitialValue = args.length > 0;
  
  if (this.length === 0 && !hasInitialValue) {
    throw new TypeError('Reduce of empty array with no initial value');
  }
  
  let startIndex: number;
  let accumulator: T | U;
  
  if (hasInitialValue) {
    startIndex = this.length - 1;
    accumulator = args[0];
  } else {
    startIndex = this.length - 1;
    while (startIndex >= 0 && !(startIndex in this)) {
      startIndex--;
    }
    if (startIndex < 0) {
      throw new TypeError('Reduce of empty array with no initial value');
    }
    accumulator = this[startIndex];
    startIndex--;
  }
  
  for (let i = startIndex; i >= 0; i--) {
    if (i in this) {
      accumulator = callbackfn(accumulator, this[i], i, this);
    }
  }
  
  return accumulator;
};
```

---

## Real-World Applications

1. **Data Aggregation** - Sum, average, min, max calculations
2. **Data Transformation** - Convert arrays to objects/maps
3. **State Management** - Redux reducers use this pattern
4. **Data Processing Pipelines** - Chain multiple operations
5. **Report Generation** - Aggregate data for reports
6. **Shopping Cart Totals** - Calculate cart total price

---

## Summary

Your original implementation was close, but had a critical issue with sparse array handling when no initial value was provided. The key improvements were:

✅ **Proper sparse array handling** - Find first valid element, don't assume `this[0]` exists  
✅ **Better variable naming** - `hasInitialValue` instead of `initialValue` boolean  
✅ **Edge case handling** - Check for array with only empty slots  
✅ **Clearer logic flow** - Separate branches for with/without initial value  

This implementation now correctly matches the native `Array.prototype.reduce()` behavior in all cases! 🎉

