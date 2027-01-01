# Implement Array.prototype.reduce()

## 📚 Files in This Solution

- **[solution.ts](solution.ts)** - Complete TypeScript implementation with examples
- **[README.md](README.md)** - Detailed explanation and documentation
- **[IMPROVEMENTS.md](IMPROVEMENTS.md)** - Side-by-side comparison showing what was improved
- **[test.ts](test.ts)** - Comprehensive test suite (40+ tests)

---

## 🎯 Quick Start

### Run the Solution
```bash
# TypeScript
ts-node solution.ts

# Or compile and run
tsc solution.ts && node solution.js
```

### Run the Tests
```bash
ts-node test.ts
```

---

## 📖 What You'll Learn

1. **Array Reduction Patterns** - How to accumulate values into a single result
2. **Sparse Array Handling** - Properly skipping empty slots in arrays
3. **TypeScript Generics** - Type-safe implementations with multiple overloads
4. **Edge Case Management** - Handling empty arrays, sparse arrays, and special values
5. **Function Signatures** - Understanding complex method signatures

---

## 🔥 Key Concepts

### The Reduce Pattern

```typescript
array.reduce(callback, initialValue)
              ↓
  callback(accumulator, currentValue, index, array)
              ↓
         returns new accumulator
              ↓
  final accumulator is returned
```

### Critical Implementation Details

1. **Initial Value Detection**
   ```typescript
   const hasInitialValue = args.length > 0;
   // NOT: initialValue !== undefined (undefined is valid!)
   ```

2. **Sparse Array Handling**
   ```typescript
   // Find first valid element when no initial value
   while (startIndex < this.length && !(startIndex in this)) {
     startIndex++;
   }
   ```

3. **Empty Slot Detection**
   ```typescript
   if (i in this) {
     // Process this[i]
   }
   ```

---

## 🧪 Test Coverage

The test suite includes:

- ✅ Basic functionality (sum, product, min/max)
- ✅ Type transformations (array to object)
- ✅ Edge cases (empty arrays, single elements)
- ✅ Sparse arrays (with/without initial value)
- ✅ Callback parameters validation
- ✅ Special values (undefined, null, 0, empty string)
- ✅ Complex use cases (grouping, pipelines)
- ✅ Performance test (10,000 elements)

**Total: 40+ test cases**

---

## 🎓 Common Use Cases

### 1. Sum/Product
```typescript
[1, 2, 3].myReduce((sum, n) => sum + n) // 6
[1, 2, 3].myReduce((prod, n) => prod * n) // 6
```

### 2. Array to Object
```typescript
['a', 'b', 'c'].myReduce<Record<string, number>>(
  (obj, item, i) => {
    obj[item] = i;
    return obj;
  },
  {}
)
// { a: 0, b: 1, c: 2 }
```

### 3. Flatten Arrays
```typescript
[[1, 2], [3, 4]].myReduce((flat, arr) => flat.concat(arr), [])
// [1, 2, 3, 4]
```

### 4. Group By Property
```typescript
people.myReduce((groups, person) => {
  const key = person.age;
  if (!groups[key]) groups[key] = [];
  groups[key].push(person);
  return groups;
}, {})
```

---

## ⚠️ Common Pitfalls

### ❌ Wrong: Assuming `this[0]` Exists
```typescript
let accumulator = this[0]; // Might be empty slot!
```

### ✅ Correct: Find First Valid Element
```typescript
while (startIndex < this.length && !(startIndex in this)) {
  startIndex++;
}
accumulator = this[startIndex];
```

---

### ❌ Wrong: Processing Empty Slots
```typescript
for (let i = 0; i < this.length; i++) {
  accumulator = callback(accumulator, this[i], i, this);
}
```

### ✅ Correct: Skip Empty Slots
```typescript
for (let i = 0; i < this.length; i++) {
  if (i in this) {
    accumulator = callback(accumulator, this[i], i, this);
  }
}
```

---

## 🔍 Debugging Tips

### Check Your Implementation
```typescript
// Should work correctly:
[, , 1, 2, 3].myReduce((sum, n) => sum + n) // 6

// Should throw error:
[, , , ,].myReduce((sum, n) => sum + n)
// TypeError: Reduce of empty array with no initial value
```

### Compare with Native
```typescript
const test = [, , 1, 2, 3];

// Your implementation
const yours = test.myReduce((sum, n) => sum + n);

// Native implementation
const native = test.reduce((sum, n) => sum + n);

console.log(yours === native); // Should be true
```

---

## 🌟 Related Problems

After mastering `reduce()`, try implementing:

1. **Array.prototype.reduceRight()** - Same but right-to-left
2. **Array.prototype.flatMap()** - Combines map and flatten
3. **Array.prototype.groupBy()** - Proposal for native grouping
4. **Custom reducers** - Redux-style state reducers

---

## 📊 Complexity Analysis

**Time Complexity:** O(n)
- Single pass through array
- Each callback is O(1)

**Space Complexity:** O(1)
- Only stores accumulator
- No additional data structures

---

## 💡 Real-World Applications

1. **State Management** - Redux reducers use this pattern
2. **Data Aggregation** - Sum totals, calculate averages
3. **Data Transformation** - Convert between data structures
4. **Functional Programming** - Compose multiple operations
5. **Report Generation** - Aggregate data for reports

---

## 📚 Further Reading

- [MDN: Array.prototype.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
- [Understanding Reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce#description)
- [Sparse Arrays in JavaScript](https://2ality.com/2012/06/dense-arrays.html)
- [TypeScript Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)

---

## ✨ Summary

The `reduce()` method is one of the most powerful array methods in JavaScript. This implementation demonstrates:

✅ Proper sparse array handling  
✅ Correct edge case management  
✅ Type-safe TypeScript implementation  
✅ Full compatibility with native behavior  

The key challenge is handling the initialization phase when no initial value is provided, especially with sparse arrays. Always use the `in` operator to check for property existence!

Happy coding! 🚀

