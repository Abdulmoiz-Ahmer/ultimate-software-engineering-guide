# Array Methods Challenges

Challenges focused on implementing JavaScript's built-in array methods from scratch. These exercises help you understand how array methods work under the hood and master important JavaScript concepts.

---

## 🎯 What You'll Learn

- How JavaScript array methods are implemented internally
- Higher-order functions and callbacks
- The `this` keyword and binding with `.call()` and `.apply()`
- Sparse array handling
- Function signatures and optional parameters
- Creating polyfills for browser compatibility

---

## 📝 Challenges

### Beginner

- **[Implement Array.prototype.map()](implement-map/)** - Transform array elements with a callback function
- **[Implement Array.prototype.reduce()](implement-reduce/)** - Reduce an array to a single value using an accumulator

---

## 🧠 Key Concepts

### Higher-Order Functions

A **higher-order function** is a function that:

- Takes one or more functions as arguments, OR
- Returns a function as its result

```javascript
// map() is a higher-order function
[1, 2, 3].map((x) => x * 2); // Takes a function as argument
```

---

### The `this` Keyword in Callbacks

Many array methods accept an optional `thisArg` parameter that sets the `this` context inside the callback:

```javascript
const multiplier = { factor: 10 };

[1, 2, 3].map(function (num) {
  return num * this.factor;
}, multiplier); // thisArg sets 'this' to multiplier
// Output: [10, 20, 30]
```

**Note:** Arrow functions ignore `thisArg` because they don't have their own `this`.

---

### Function.prototype.call()

The `.call()` method calls a function with a specific `this` value:

```javascript
function greet(greeting) {
  return `${greeting}, ${this.name}!`;
}

const person = { name: "Alice" };
greet.call(person, "Hello"); // "Hello, Alice!"
```

In array method implementations, we use `.call()` to pass `thisArg`:

```javascript
callback.call(thisArg, element, index, array);
```

---

### Sparse Arrays

A **sparse array** is an array with empty slots (not `undefined`, but truly empty):

```javascript
const sparse = [1, , 3]; // Index 1 is empty

console.log(sparse.length); // 3
console.log(1 in sparse); // false (empty slot)
console.log(sparse[1]); // undefined (but it's an empty slot)
```

**How to detect empty slots:**

```javascript
const arr = [1, undefined, 3, , 5];

// Check if index exists
console.log(1 in arr); // true (has undefined)
console.log(3 in arr); // false (empty slot)

// Native methods preserve empty slots
arr.map((x) => x * 2); // [2, NaN, 6, empty, 10]
```

**In implementations, use the `in` operator:**

```javascript
for (let i = 0; i < array.length; i++) {
  if (i in array) {
    // Skip empty slots
    // Process array[i]
  }
}
```

---

## 📚 Common Array Method Signatures

### Transformation Methods

```javascript
// map() - Transform each element
arr.map(callback(element, index, array), thisArg?)

// flatMap() - Map and flatten one level
arr.flatMap(callback(element, index, array), thisArg?)
```

### Filtering Methods

```javascript
// filter() - Keep elements that pass a test
arr.filter(callback(element, index, array), thisArg?)

// find() - Find first element that passes a test
arr.find(callback(element, index, array), thisArg?)

// findIndex() - Find index of first element that passes
arr.findIndex(callback(element, index, array), thisArg?)
```

### Iteration Methods

```javascript
// forEach() - Execute a function on each element
arr.forEach(callback(element, index, array), thisArg?)

// every() - Test if all elements pass
arr.every(callback(element, index, array), thisArg?)

// some() - Test if at least one element passes
arr.some(callback(element, index, array), thisArg?)
```

### Reduction Methods

```javascript
// reduce() - Reduce array to single value (left to right)
arr.reduce(callback(accumulator, element, index, array), initialValue?)

// reduceRight() - Reduce array to single value (right to left)
arr.reduceRight(callback(accumulator, element, index, array), initialValue?)
```

---

## 🎓 Implementation Patterns

### Pattern 1: Transform Each Element (map, filter)

```javascript
Array.prototype.myMethod = function (callback, thisArg) {
  const result = [];

  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      // Transform or test the element
      const value = callback.call(thisArg, this[i], i, this);
      result.push(value); // or conditionally push
    }
  }

  return result;
};
```

---

### Pattern 2: Find Elements (find, findIndex)

```javascript
Array.prototype.myFind = function (callback, thisArg) {
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (callback.call(thisArg, this[i], i, this)) {
        return this[i]; // or return i for findIndex
      }
    }
  }
  return undefined; // or -1 for findIndex
};
```

---

### Pattern 3: Test All/Some Elements (every, some)

```javascript
Array.prototype.myEvery = function (callback, thisArg) {
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (!callback.call(thisArg, this[i], i, this)) {
        return false; // Early exit if test fails
      }
    }
  }
  return true;
};
```

---

### Pattern 4: Reduce to Single Value (reduce)

```javascript
Array.prototype.myReduce = function (callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;

  if (initialValue === undefined) {
    // Find first non-empty slot
    while (startIndex < this.length && !(startIndex in this)) {
      startIndex++;
    }
    accumulator = this[startIndex];
    startIndex++;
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

## ⚠️ Common Pitfalls

### Pitfall 1: Modifying the Original Array

```javascript
// ❌ Wrong - modifies original
Array.prototype.myMap = function (callback) {
  for (let i = 0; i < this.length; i++) {
    this[i] = callback(this[i]);
  }
  return this;
};

// ✅ Correct - creates new array
Array.prototype.myMap = function (callback, thisArg) {
  const result = new Array(this.length);
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }
  return result;
};
```

---

### Pitfall 2: Not Handling Sparse Arrays

```javascript
// ❌ Wrong - processes empty slots
for (let i = 0; i < this.length; i++) {
  result[i] = callback(this[i], i, this);
}

// ✅ Correct - skips empty slots
for (let i = 0; i < this.length; i++) {
  if (i in this) {
    result[i] = callback(this[i], i, this);
  }
}
```

---

### Pitfall 3: Not Passing All Arguments

```javascript
// ❌ Wrong - only passes element
callback(this[i]);

// ✅ Correct - passes element, index, array
callback.call(thisArg, this[i], i, this);
```

---

### Pitfall 4: Forgetting thisArg

```javascript
// ❌ Wrong - no context binding
callback(this[i], i, this);

// ✅ Correct - binds thisArg
callback.call(thisArg, this[i], i, this);
```

---

## 🔗 Related Topics

- **[Closures and Scope](../closures-and-scope/)** - Understanding closure patterns
- **[Functional Programming](../../../../software-design-patterns/functional-design-patterns/)** - FP patterns with arrays
- **[Problem Solving Patterns](../../../../problem-solving-patterns/)** - Algorithm challenges

---

## 📖 Recommended Reading

- [MDN: Array methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN: Function.prototype.call()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call)
- [Understanding Sparse Arrays](https://2ality.com/2012/06/dense-arrays.html)
- [JavaScript Polyfills](https://developer.mozilla.org/en-US/docs/Glossary/Polyfill)

---

## 🎯 Practice Roadmap

1. **Start with map()** - Understand the basic pattern
2. **Move to filter()** - Add conditional logic
3. **Implement reduce()** - Handle accumulator pattern
4. **Try forEach()** - Understand iteration without return
5. **Challenge: flat()** - Handle nested arrays recursively
6. **Advanced: flatMap()** - Combine mapping and flattening

---

## ✨ Why This Matters

Understanding array method implementations helps you:

1. **Debug confidently** - Know exactly what happens internally
2. **Write polyfills** - Support older browsers
3. **Ace interviews** - Common JavaScript interview questions
4. **Optimize code** - Understand performance implications
5. **Master JavaScript** - Deep understanding of core concepts

Happy coding! 🚀
