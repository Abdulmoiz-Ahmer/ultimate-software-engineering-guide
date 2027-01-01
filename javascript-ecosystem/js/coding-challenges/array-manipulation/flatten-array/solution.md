# Array Flatten - Quick Reference Cheat Sheet

## 🎯 Problem

Flatten nested arrays into a single level.

**Input:** `[1, [2, [3]]]`  
**Output:** `[1, 2, 3]`

---

## 💻 Solutions

### 1. Recursive (Recommended) ⭐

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

**Complexity:** O(n) time, O(d) space  
**Best for:** Clarity, maintainability, most use cases

---

### 2. Iterative with Stack

```typescript
function flattenIterative<T>(value: Array<ArrayValue<T>>): Array<T> {
  const result: Array<T> = [];
  const stack = [...value].reverse();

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

**Complexity:** O(n) time, O(n) space  
**Best for:** Avoiding recursion, very deep nesting

---

### 3. Reduce (Functional)

```typescript
function flattenReduce<T>(value: Array<ArrayValue<T>>): Array<T> {
  return value.reduce<Array<T>>((acc, element) => {
    return Array.isArray(element)
      ? acc.concat(flattenReduce(element))
      : acc.concat(element);
  }, []);
}
```

**Complexity:** O(n) time, O(d) space  
**Best for:** Functional programming style

---

### 4. Generator (Lazy)

```typescript
function* flattenGenerator<T>(value: Array<ArrayValue<T>>): Generator<T> {
  for (const element of value) {
    if (Array.isArray(element)) {
      yield* flattenGenerator(element);
    } else {
      yield element;
    }
  }
}

// Usage: Array.from(flattenGenerator(array))
```

**Complexity:** O(n) time, O(d) space  
**Best for:** Lazy evaluation, large arrays

---

### 5. Native (ES2019+)

```typescript
function flattenNative<T>(value: Array<ArrayValue<T>>): Array<T> {
  return value.flat(Infinity) as Array<T>;
}
```

**Complexity:** O(n) time, O(n) space  
**Best for:** Modern environments, simplicity

---

## 📊 Comparison

| Approach | Lines | Recursion | Readability | Performance |
|----------|-------|-----------|-------------|-------------|
| Recursive | 10 | Yes | ⭐⭐⭐ | ⭐⭐⭐ |
| Iterative | 12 | No | ⭐⭐ | ⭐⭐⭐ |
| Reduce | 7 | Yes | ⭐⭐⭐ | ⭐⭐ |
| Generator | 9 | Yes | ⭐⭐ | ⭐⭐⭐ |
| Native | 1 | No | ⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## 🧪 Quick Tests

```typescript
// Basic
flatten([1, 2, 3])              // [1, 2, 3] ✓
flatten([])                     // [] ✓

// Nested
flatten([1, [2]])               // [1, 2] ✓
flatten([[1], [2]])             // [1, 2] ✓
flatten([1, [2, [3]]])          // [1, 2, 3] ✓

// Deep
flatten([1, [2, [3, [4, [5]]]]])  // [1, 2, 3, 4, 5] ✓

// Empty arrays
flatten([1, [], 2])             // [1, 2] ✓
flatten([1, [[], 2], 3])        // [1, 2, 3] ✓

// Mixed types
flatten([1, ['a'], [true]])     // [1, 'a', true] ✓
```

---

## ⚠️ Common Mistakes

```typescript
// ❌ Wrong - only flattens one level
[].concat(...arr)

// ❌ Wrong - mutates original
arr.flat()  // This is fine, but need Infinity for deep

// ❌ Wrong - doesn't recurse
function flatten(arr) {
  return arr.reduce((acc, val) => acc.concat(val), []);
}

// ✅ Right - recurses fully
function flatten(arr) {
  return arr.reduce((acc, val) => 
    Array.isArray(val) ? acc.concat(flatten(val)) : acc.concat(val)
  , []);
}
```

---

## 🎓 Key Concepts

1. **Recursion** - Natural for tree-like structures
2. **Array.isArray()** - Reliable type checking
3. **Spread operator** - `...arr` for clean syntax
4. **Type safety** - `ArrayValue<T> = T | Array<ArrayValue<T>>`

---

## 💡 Interview Script

**"I'll use recursion to flatten the array:**

1. **Iterate** through each element
2. **Check** if element is array using Array.isArray()
3. **If array:** recursively flatten and spread results
4. **If not:** add directly to result
5. **Complexity:** O(n) time for n total elements, O(d) space for d depth"

---

## 🔧 Template

```typescript
type ArrayValue<T> = T | Array<ArrayValue<T>>;

function flatten<T>(value: Array<ArrayValue<T>>): Array<T> {
  const result: Array<T> = [];
  
  for (const element of value) {
    if (Array.isArray(element)) {
      result.push(...flatten(element)); // Recurse
    } else {
      result.push(element);              // Base case
    }
  }
  
  return result;
}
```

---

## 📈 Complexity

**Time:** O(n) where n = total elements
**Space:** O(d) where d = max depth (recursion stack)

---

## 🎯 Related Patterns

```typescript
// flatMap (map then flatten)
const flatMap = (arr, fn) => flatten(arr.map(fn));

// Deep clone
const deepClone = (obj) => {
  if (Array.isArray(obj)) {
    return obj.map(deepClone);
  }
  // ... handle objects
};

// Tree traversal
const traverse = (node) => {
  if (!node.children) return [node];
  return [node, ...flatten(node.children.map(traverse))];
};
```

---

## 🔗 Related Problems

- **Deep Clone** - Similar recursive pattern
- **Flatten Object** - Object version
- **Tree Traversal** - DFS/BFS
- **flatMap** - Map + flatten

---

## ✅ Checklist

Before submitting:
- [ ] Handles empty arrays
- [ ] Handles deep nesting
- [ ] Preserves element order
- [ ] Type-safe with TypeScript
- [ ] O(n) time complexity
- [ ] Clean, readable code

---

## 🎨 Visual Flow

```
[1, [2, [3]]]
    ↓
┌───┴───┐
1   [2,[3]]  ← Check each element
        ↓
    ┌───┴───┐
    2   [3]   ← Recurse on arrays
            ↓
            3
            
Result: [1, 2, 3] ✓
```

---

Print this for quick reference! 📄✨

