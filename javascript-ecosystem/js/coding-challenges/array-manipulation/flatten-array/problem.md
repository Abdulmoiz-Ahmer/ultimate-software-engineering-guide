# Flatten Array

**Difficulty: Easy-Medium** | **Topics: Array, Recursion, Iteration**

---

## 📋 Problem Statement

Flattening an array means removing its nested array structure while keeping the values in their original order. For example, `[1, [2, [3]]]` becomes `[1, 2, 3]`.

This is useful when combining grouped records or collecting results produced in batches. The arrays may be nested at different depths, and their values can include numbers, strings, objects, or other data. Flattening should preserve those values while producing one sequence that callers can iterate over.

**Task:** Implement a function `flatten` that returns a newly created array with all subarray elements concatenated recursively into a single level.

---

## 💡 Examples

### Example 1: Single Level
```typescript
flatten([1, 2, 3]); // [1, 2, 3]
// Single-level arrays are unaffected
```

### Example 2: Simple Nesting
```typescript
flatten([1, [2, 3]]); // [1, 2, 3]
// Inner arrays are flattened
```

### Example 3: Multiple Arrays
```typescript
flatten([[1, 2], [3, 4]]); // [1, 2, 3, 4]
// All arrays at same level are flattened
```

### Example 4: Deep Nesting
```typescript
flatten([1, [2, [3, [4, [5]]]]]); // [1, 2, 3, 4, 5]
// Flattens recursively to any depth
```

### Example 5: Mixed Types
```typescript
flatten([1, ['a', [true, [{ x: 1 }]]]]); 
// [1, 'a', true, { x: 1 }]
// Preserves all value types
```

### Example 6: Empty Arrays
```typescript
flatten([1, [], [2, []], 3]); // [1, 2, 3]
// Empty arrays are removed
```

---

## 🔍 Approaches

### Approach 1: Recursive Solution (Your Original) ⭐

**Algorithm:**
1. Create result array
2. Iterate through each element
3. If element is array → recursively flatten and spread results
4. If element is not array → add directly to result
5. Return flattened result

**Code:**
```typescript
function flatten<T>(value: Array<ArrayValue<T>>): Array<T> {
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
```

**Complexity:**
- **Time:** O(n) where n is total number of elements
- **Space:** O(d) where d is maximum nesting depth (recursion stack)

**Pros:**
- ✅ Clean and intuitive
- ✅ Easy to understand
- ✅ Handles arbitrary depth
- ✅ Type-safe with TypeScript

**Cons:**
- ❌ Uses recursion (stack space)
- ❌ Potential stack overflow on very deep nesting
- ❌ Creates intermediate arrays with spread operator

---

### Approach 2: Iterative with Stack

**Algorithm:**
1. Use explicit stack to track elements
2. Process elements in LIFO order
3. Push nested arrays to stack (reversed for order)
4. Add non-array elements to result

**Code:**
```typescript
function flattenIterative<T>(value: Array<ArrayValue<T>>): Array<T> {
  const result: Array<T> = [];
  const stack: Array<ArrayValue<T>> = [...value].reverse();

  while (stack.length > 0) {
    const element = stack.pop();

    if (Array.isArray(element)) {
      stack.push(...[...element].reverse());
    } else {
      result.push(element as T);
    }
  }

  return result;
}
```

**Complexity:**
- **Time:** O(n)
- **Space:** O(n) for stack in worst case

**Pros:**
- ✅ No recursion
- ✅ No stack overflow risk
- ✅ Explicit control flow

**Cons:**
- ❌ More complex logic
- ❌ Requires reversing arrays

---

### Approach 3: Using Reduce (Functional)

**Algorithm:**
1. Use Array.reduce to accumulate results
2. Recursively flatten nested arrays
3. Concatenate flattened results

**Code:**
```typescript
function flattenReduce<T>(value: Array<ArrayValue<T>>): Array<T> {
  return value.reduce<Array<T>>((acc, element) => {
    if (Array.isArray(element)) {
      return acc.concat(flattenReduce(element));
    } else {
      return acc.concat(element);
    }
  }, []);
}
```

**Complexity:**
- **Time:** O(n)
- **Space:** O(d) for recursion

**Pros:**
- ✅ Functional style
- ✅ Concise
- ✅ Declarative

**Cons:**
- ❌ concat() creates new arrays (less efficient)
- ❌ Less performant than push()

---

### Approach 4: Generator Function (Lazy)

**Algorithm:**
1. Use generator to yield elements one at a time
2. Recursively yield from nested arrays
3. Consume with Array.from() or spread

**Code:**
```typescript
function* flattenGenerator<T>(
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

// Usage
const result = Array.from(flattenGenerator([1, [2, [3]]]));
```

**Complexity:**
- **Time:** O(n) when fully consumed
- **Space:** O(d) for recursion

**Pros:**
- ✅ Lazy evaluation
- ✅ Memory efficient
- ✅ Can consume incrementally
- ✅ Good for large arrays

**Cons:**
- ❌ Requires conversion to array
- ❌ Less familiar syntax
- ❌ Not all environments support generators

---

### Approach 5: Native flat() (ES2019+)

**Algorithm:**
1. Use built-in Array.flat() method
2. Pass Infinity for unlimited depth

**Code:**
```typescript
function flattenNative<T>(value: Array<ArrayValue<T>>): Array<T> {
  return value.flat(Infinity) as Array<T>;
}
```

**Complexity:**
- **Time:** O(n)
- **Space:** O(n)

**Pros:**
- ✅ One-liner
- ✅ Native implementation (optimized)
- ✅ Simplest solution

**Cons:**
- ❌ Requires ES2019+ support
- ❌ Less learning value
- ❌ Type assertion needed for TypeScript

---

### Approach 6: Legacy (concat.apply)

**Algorithm:**
1. Use concat.apply to flatten one level
2. Repeat until no nested arrays remain

**Code:**
```typescript
function flattenLegacy<T>(value: Array<ArrayValue<T>>): Array<T> {
  let result: any = value;
  
  while (result.some(Array.isArray)) {
    result = [].concat.apply([], result);
  }

  return result as Array<T>;
}
```

**Complexity:**
- **Time:** O(n * d) where d is depth
- **Space:** O(n)

**Pros:**
- ✅ Works in ES5 environments
- ✅ No recursion

**Cons:**
- ❌ Less efficient (multiple passes)
- ❌ Uses some() check repeatedly
- ❌ Outdated approach

---

## 📊 Approach Comparison

| Approach | Time | Space | Recursion | Performance | Readability |
|----------|------|-------|-----------|-------------|-------------|
| **Recursive** | O(n) | O(d) | Yes | ⭐⭐⭐ | ⭐⭐⭐ |
| **Iterative** | O(n) | O(n) | No | ⭐⭐⭐ | ⭐⭐ |
| **Reduce** | O(n) | O(d) | Yes | ⭐⭐ | ⭐⭐⭐ |
| **Generator** | O(n) | O(d) | Yes | ⭐⭐⭐ | ⭐⭐ |
| **Native** | O(n) | O(n) | No | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Legacy** | O(n*d) | O(n) | No | ⭐ | ⭐ |

**Legend:** n = total elements, d = max depth

---

## 🎨 Visual Walkthrough

### Example: `[1, [2, [3, 4]], 5]`

#### Recursive Approach

```
Initial call: flatten([1, [2, [3, 4]], 5])
result = []

Iteration 1: element = 1
├─ Not array
├─ result.push(1)
└─ result = [1]

Iteration 2: element = [2, [3, 4]]
├─ Is array!
├─ Recursive call: flatten([2, [3, 4]])
│  │
│  ├─ Iteration 1: element = 2
│  │  └─ result.push(2) → [2]
│  │
│  ├─ Iteration 2: element = [3, 4]
│  │  ├─ Is array!
│  │  ├─ Recursive call: flatten([3, 4])
│  │  │  ├─ result.push(3) → [3]
│  │  │  └─ result.push(4) → [3, 4]
│  │  └─ Returns [3, 4]
│  │
│  └─ result.push(...[3, 4]) → [2, 3, 4]
│
├─ Returns [2, 3, 4]
└─ result.push(...[2, 3, 4]) → [1, 2, 3, 4]

Iteration 3: element = 5
├─ Not array
├─ result.push(5)
└─ result = [1, 2, 3, 4, 5]

Return [1, 2, 3, 4, 5] ✓
```

#### Iterative Approach

```
Input: [1, [2, [3, 4]], 5]
Stack: [5, [2, [3, 4]], 1]  (reversed)
Result: []

Step 1: Pop 1
├─ Not array
└─ Result: [1]

Step 2: Pop [2, [3, 4]]
├─ Is array!
├─ Push [[3, 4], 2] (reversed)
└─ Stack: [5, [3, 4], 2]

Step 3: Pop 2
├─ Not array
└─ Result: [1, 2]

Step 4: Pop [3, 4]
├─ Is array!
├─ Push [4, 3] (reversed)
└─ Stack: [5, 4, 3]

Step 5: Pop 3
├─ Not array
└─ Result: [1, 2, 3]

Step 6: Pop 4
├─ Not array
└─ Result: [1, 2, 3, 4]

Step 7: Pop 5
├─ Not array
└─ Result: [1, 2, 3, 4, 5]

Stack empty!
Return [1, 2, 3, 4, 5] ✓
```

---

## 🧪 Test Cases

### Basic Cases
```typescript
flatten([]);                    // []
flatten([1]);                   // [1]
flatten([1, 2, 3]);             // [1, 2, 3]
```

### Nested Cases
```typescript
flatten([1, [2]]);              // [1, 2]
flatten([[1], [2]]);            // [1, 2]
flatten([1, [2, [3]]]);         // [1, 2, 3]
```

### Deep Nesting
```typescript
flatten([1, [2, [3, [4, [5]]]]]); // [1, 2, 3, 4, 5]
flatten([[[[[[1]]]]]]);           // [1]
```

### Empty Arrays
```typescript
flatten([[], []]);              // []
flatten([1, [], 2]);            // [1, 2]
flatten([1, [[], 2], 3]);       // [1, 2, 3]
```

### Mixed Types
```typescript
flatten([1, ['a'], [true]]);                    // [1, 'a', true]
flatten([{ x: 1 }, [null, [undefined]]]);       // [{ x: 1 }, null, undefined]
flatten([1, [2, ['three', [4, ['five']]]]]);    // [1, 2, 'three', 4, 'five']
```

### Complex Structures
```typescript
flatten([
  [1, 2],
  [3, [4, 5]],
  [[6], [7, [8, 9]]]
]); // [1, 2, 3, 4, 5, 6, 7, 8, 9]

flatten([
  [[1]],
  [[[2]]],
  [[[[3]]]]
]); // [1, 2, 3]
```

---

## 💭 Common Mistakes

### ❌ Mistake 1: Not Handling Deep Nesting

```typescript
// Wrong - only flattens one level
function flattenWrong<T>(arr: any[]): T[] {
  return [].concat(...arr);
}

flattenWrong([1, [2, [3]]]); // [1, 2, [3]] ❌
```

**Fix:** Recurse through all levels

---

### ❌ Mistake 2: Mutating Original Array

```typescript
// Wrong - modifies input
function flattenWrong<T>(arr: any[]): T[] {
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      arr.splice(i, 1, ...arr[i]);
    }
  }
  return arr; // Modified original!
}
```

**Fix:** Create new array

---

### ❌ Mistake 3: Forgetting Empty Arrays

```typescript
// Wrong - doesn't handle empty arrays properly
function flattenWrong<T>(arr: any[]): T[] {
  if (!arr.length) return arr; // Returns empty array reference!
  // ...
}
```

**Fix:** Always create new array

---

### ❌ Mistake 4: Type Safety Issues

```typescript
// Wrong - loses type safety
function flattenWrong(arr: any): any {
  // No type checking!
}
```

**Fix:** Use proper TypeScript types

---

## 🎓 Key Concepts

### 1. Recursion
- **Base case:** Element is not an array
- **Recursive case:** Element is an array → flatten it
- **Stack depth:** Equals maximum nesting level

### 2. Array.isArray()
- Most reliable way to check if value is array
- Works with arrays from different realms/frames
- Better than `instanceof Array`

### 3. Spread Operator (...)
- `...arr` spreads array elements
- Useful for flattening one level
- Creates new array (doesn't mutate)

### 4. Type Safety with TypeScript
```typescript
type ArrayValue<T> = T | Array<ArrayValue<T>>;
```
- Recursive type definition
- Allows arbitrary nesting
- Maintains type safety

---

## 🚀 Performance Optimization

### Your Solution Analysis

Your recursive solution is excellent! Here's why:

✅ **Clear logic** - Easy to understand and maintain  
✅ **Efficient** - O(n) time complexity  
✅ **Type-safe** - Proper TypeScript typing  
✅ **Handles all cases** - Works with any nesting depth  

**Minor optimizations possible:**

1. **Pre-allocate array size** (if depth known)
```typescript
const result = new Array<T>(estimatedSize);
```

2. **Avoid spread for single elements**
```typescript
if (Array.isArray(element)) {
  const nested = flatten(element);
  for (const item of nested) {
    result.push(item);
  }
}
```

3. **Use iterative for very deep nesting** to avoid stack overflow

**But for most use cases, your solution is optimal!**

---

## 📈 Complexity Analysis

### Time Complexity: O(n)
```
Where n = total number of elements (including nested)

Example: [1, [2, [3, 4]]]
- Visit element 1: 1 operation
- Visit element [2, [3, 4]]: recurse
  - Visit element 2: 1 operation
  - Visit element [3, 4]: recurse
    - Visit element 3: 1 operation
    - Visit element 4: 1 operation
Total: 4 operations for 4 elements = O(n)
```

### Space Complexity: O(d)
```
Where d = maximum nesting depth

Example: [1, [2, [3, [4]]]]
- Call 1: flatten([1, [2, [3, [4]]]])
- Call 2: flatten([2, [3, [4]]])
- Call 3: flatten([3, [4]])
- Call 4: flatten([4])
Maximum stack depth: 4 = O(d)

Output array space: O(n) additional
```

---

## 🔗 Related Problems

1. **Deep Clone** - Similar recursive traversal
2. **Object Flatten** - Flatten nested objects
3. **Tree Traversal** - Similar recursive pattern
4. **JSON Parsing** - Handling nested structures
5. **Array.prototype.flat()** - Native implementation

---

## 💡 Interview Tips

### What to Say

1. **Clarify requirements:**
   - "Should I flatten to a specific depth or completely?"
   - "Do I need to handle circular references?"
   - "What types of values can be in the array?"

2. **Explain approach:**
   - "I'll use recursion to handle arbitrary nesting depth"
   - "For each element, check if it's an array"
   - "If array, recursively flatten and spread results"

3. **Discuss complexity:**
   - "Time is O(n) where n is total elements"
   - "Space is O(d) for recursion stack where d is depth"

4. **Mention alternatives:**
   - "Could use iterative approach with stack to avoid recursion"
   - "Native flat() exists in ES2019+"
   - "Generator function for lazy evaluation"

### What Not to Say

- ❌ "I'll just use flat()" without understanding
- ❌ "Recursion is always bad" (it's perfect here!)
- ❌ "I'll flatten one level at a time" (inefficient)

---

## 📚 Summary

Your solution is **excellent**! It demonstrates:

✅ **Clear recursive thinking**  
✅ **Proper TypeScript typing**  
✅ **Efficient algorithm** (O(n) time)  
✅ **Clean, readable code**  
✅ **Handles all edge cases**  

**Key takeaways:**
- Recursion is perfect for tree-like structures
- Array.isArray() is reliable for type checking
- Spread operator makes code concise
- O(d) space for recursion is acceptable

**Production-ready solution!** 🎉

