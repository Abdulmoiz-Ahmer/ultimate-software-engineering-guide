# JavaScript Coding Challenges

A collection of JavaScript-specific coding challenges that focus on language features, patterns, and concepts unique to JavaScript.

Unlike algorithmic problem-solving patterns, these challenges emphasize **JavaScript-specific features** such as closures, prototypes, the `this` keyword, event loop, and ES6+ features.

---

## 📂 Categories

### [Closures and Scope](closures-and-scope/)

Problems focusing on lexical scope, closures, and data encapsulation:

- **[Create Counter Object](closures-and-scope/create-counter-object/)** - Using getters and closures for auto-incrementing properties

### [Array Methods](array-methods/)

Implement JavaScript's built-in array methods from scratch:

- **[Implement Array.prototype.map()](array-methods/implement-map/)** - Transform array elements with callbacks
- **[Implement Array.prototype.reduce()](array-methods/implement-reduce/)** - Reduce an array to a single value

### [Array Manipulation](array-manipulation/)

JavaScript-specific array manipulation focusing on recursion and type safety:

- **[Flatten Array](array-manipulation/flatten-array/)** - Flatten nested arrays recursively with TypeScript types

For algorithmic array problems, see:

- [Two Pointers Pattern](/problem-solving-patterns/two-pointers/) - Move Zeroes, etc.
- [Hash Maps Pattern](/problem-solving-patterns/hash-maps/) - Longest Consecutive Sequence, etc.

---

## 🎯 Why These Challenges Matter

While traditional algorithm challenges (like those on LeetCode) are language-agnostic and focus on data structures and algorithms, these JavaScript challenges help you:

✅ **Master JavaScript-specific features** that make the language unique  
✅ **Understand how JavaScript works under the hood** (closures, prototypes, event loop)  
✅ **Write idiomatic JavaScript code** that leverages the language's strengths  
✅ **Prepare for JavaScript-focused interviews** at companies that use JS heavily  
✅ **Build a deeper mental model** of scope, context, and execution

---

## 🧩 Challenge Categories (Planned)

- ✅ **Closures and Scope** - Lexical scope, closure patterns, data privacy
- ✅ **Array Methods** - Implementing built-in array methods from scratch
- 🔲 **Object-Oriented JavaScript** - Prototypes, inheritance, `this` keyword
- 🔲 **Asynchronous JavaScript** - Promises, async/await, event loop
- 🔲 **Functional Programming** - Higher-order functions, currying, composition
- 🔲 **ES6+ Features** - Destructuring, spread/rest, symbols, proxies
- 🔲 **DOM and Events** - Event delegation, bubbling, custom events
- 🔲 **Performance and Optimization** - Debouncing, throttling, memoization
- 🔲 **Advanced Patterns** - Module pattern, revealing module, pub/sub

---

## 📚 Structure

Each challenge follows this structure:

```
challenge-name/
├── problem.md      # Problem statement with examples
├── solution.md     # Detailed explanation and alternatives
├── solution.js     # JavaScript solution
└── solution.ts     # TypeScript solution (when applicable)
```

---

## 🎓 Learning Path

### Beginner

Start with closures and basic scope challenges. These form the foundation of JavaScript's execution model.

### Intermediate

Move to object-oriented patterns, asynchronous code, and functional programming concepts.

### Advanced

Tackle performance optimization, advanced patterns, and low-level JavaScript features like proxies and symbols.

---

## 🤝 Contributing

These challenges complement the [Problem Solving Patterns](../../../problem-solving-patterns/) section, which focuses on language-agnostic algorithms and data structures.

Contributions are welcome! When adding a challenge:

1. Focus on JavaScript-specific features or patterns
2. Provide clear problem statements with examples
3. Include detailed explanations of concepts
4. Offer alternative solutions when applicable
5. Add both JavaScript and TypeScript implementations

---

## 📖 Recommended Reading

Before diving into these challenges, review:

- [Closures (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures)
- [this keyword (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)
- [Event Loop Explained](https://www.youtube.com/watch?v=8aGhZQkoFbQ)
- [You Don't Know JS (book series)](https://github.com/getify/You-Dont-Know-JS)

---

## 🔗 Related Sections

- [Problem Solving Patterns](../../../problem-solving-patterns/) - Algorithm challenges (language-agnostic)
- [Software Design Patterns](../../../software-design-patterns/) - Design patterns in JavaScript
- [Vanilla JS Resources](../README.md) - Curated learning resources
