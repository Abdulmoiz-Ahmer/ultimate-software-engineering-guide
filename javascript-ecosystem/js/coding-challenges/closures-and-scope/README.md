# Closures and Scope Challenges

Challenges focused on understanding and mastering **closures**, **lexical scope**, and **data encapsulation** in JavaScript.

---

## 🎯 What You'll Learn

- How closures work in JavaScript
- Lexical scope and scope chains
- Private variables and data hiding
- Function factories and higher-order functions
- Practical applications of closures

---

## 📝 Challenges

### Beginner

- **[Create Counter Object](create-counter-object/)** - Build an auto-incrementing counter using getters and closures

---

## 🧠 Key Concepts

### Closure

A **closure** is a function that has access to variables in its outer (enclosing) lexical scope, even after the outer function has returned.

```javascript
function outer() {
  let count = 0; // This variable is "closed over"
  
  return function inner() {
    return count++; // inner() has access to count
  };
}

const increment = outer();
console.log(increment()); // 0
console.log(increment()); // 1
// outer() has finished executing, but count is still accessible!
```

### Lexical Scope

JavaScript uses **lexical scoping** (also called static scoping), meaning the scope of a variable is determined by its position in the source code.

```javascript
let global = "global";

function outer() {
  let outerVar = "outer";
  
  function inner() {
    let innerVar = "inner";
    console.log(global);   // ✅ Accessible
    console.log(outerVar); // ✅ Accessible
    console.log(innerVar); // ✅ Accessible
  }
  
  inner();
}
```

### Scope Chain

When a variable is accessed, JavaScript looks for it in:
1. The current scope
2. The enclosing scope
3. The next enclosing scope
4. ... all the way up to the global scope

This chain of scopes is called the **scope chain**.

---

## 💡 Common Use Cases for Closures

### 1. Data Privacy

```javascript
function createBankAccount(initialBalance) {
  let balance = initialBalance;
  
  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount <= balance) {
        balance -= amount;
        return balance;
      }
      return "Insufficient funds";
    },
    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(100);
account.deposit(50);  // 150
account.withdraw(30); // 120
// account.balance is not accessible directly - it's private!
```

### 2. Function Factories

```javascript
function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

### 3. Memoization

```javascript
function memoize(fn) {
  const cache = {};
  
  return function(...args) {
    const key = JSON.stringify(args);
    if (key in cache) {
      return cache[key];
    }
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}
```

### 4. Event Handlers

```javascript
function setupButtons() {
  for (let i = 0; i < 5; i++) {
    const button = document.createElement('button');
    button.textContent = `Button ${i}`;
    
    // Each click handler closes over its own copy of i
    button.addEventListener('click', () => {
      console.log(`Clicked button ${i}`);
    });
  }
}
```

---

## ⚠️ Common Pitfalls

### Pitfall 1: Loop Closures with `var`

```javascript
// ❌ Problem
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 3, 3, 3 (not 0, 1, 2!)

// ✅ Solution 1: Use let
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 0, 1, 2

// ✅ Solution 2: IIFE with var
for (var i = 0; i < 3; i++) {
  (function(j) {
    setTimeout(() => console.log(j), 100);
  })(i);
}
// Output: 0, 1, 2
```

### Pitfall 2: Memory Leaks

Closures keep references to variables in their scope chain, which can prevent garbage collection:

```javascript
function attachHandler() {
  const bigData = new Array(1000000).fill('data');
  
  document.getElementById('button').addEventListener('click', () => {
    // This closure keeps bigData in memory even if we don't use it!
    console.log('Clicked');
  });
}
```

**Solution:** Be mindful of what variables are in scope when creating closures.

---

## 🎓 Learning Resources

- [MDN: Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures)
- [JavaScript.info: Closures](https://javascript.info/closure)
- [You Don't Know JS: Scope & Closures](https://github.com/getify/You-Dont-Know-JS/blob/2nd-ed/scope-closures/README.md)

---

## 🔗 Related Topics

- **[JavaScript Ecosystem](../../README.md)** - Core JavaScript concepts
- **[Functional Design Patterns](../../../../software-design-patterns/functional-design-patterns/)** - FP patterns using closures
- **[Problem Solving Patterns](../../../../problem-solving-patterns/)** - Algorithm challenges

---

## ✨ Practice Tips

1. **Draw scope diagrams** - Visualize the scope chain
2. **Trace execution** - Follow the execution flow step by step
3. **Experiment in the console** - Try different variations
4. **Build real projects** - Apply closures in practical scenarios
5. **Read others' code** - See how experienced developers use closures

Happy learning! 🚀
