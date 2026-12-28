# Create a Counter Object

## Problem Statement

Create a function `createCounter()` that returns an object with a `count` property. This property should:

- Start at an initial value of `0`
- Increment by `1` every time it is **accessed** (read)
- **Cannot be altered** by assignment (write operations are ignored)

### Expected Behavior:

```javascript
const counter = createCounter()
counter.count // 0, then it increments
counter.count // 1
counter.count // 2
counter.count = 100 // assignment is ignored
counter.count // 3 (continues from where it left off)
```

### Constraints:

- The counter must start at `0`
- Each read access must increment the value
- Write operations (assignments) must be silently ignored
- The solution should use JavaScript's object property features

### Key Concepts Tested:

- **Closures** - Maintaining private state
- **Getters** - Computed property access
- **Encapsulation** - Data privacy in JavaScript
