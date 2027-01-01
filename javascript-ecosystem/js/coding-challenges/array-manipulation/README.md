# Array Manipulation Challenges

Collection of array manipulation problems focusing on in-place modifications, two-pointer techniques, and efficient algorithms.

---

## 📝 Problems

### Easy-Medium

- **[Flatten Array](flatten-array/)**
  - Flatten nested arrays to a single level recursively
  - Topics: Array, Recursion, Iteration
  - Difficulty: Easy-Medium
  - Key Concepts: Recursion, type safety, tree traversal

---

## 🔗 Related Problem-Solving Patterns

For general algorithmic array problems, see:

- **[Two Pointers Pattern](/problem-solving-patterns/two-pointers/)** - In-place array manipulation
  - [Move Zeroes](/problem-solving-patterns/two-pointers/move-zeroes/) - LeetCode #283
- **[Hash Maps Pattern](/problem-solving-patterns/hash-maps/)** - HashSet optimization
  - [Longest Consecutive Sequence](/problem-solving-patterns/hash-maps/longest-consecutive-sequence/) - LeetCode #128

---

## 🎯 Key Concepts

### 1. In-Place Modification

Modifying an array without creating additional arrays:

- Space complexity: O(1)
- Directly manipulate elements by index
- Common in interview questions with space constraints

### 2. Two-Pointer Technique

Using multiple pointers to track different positions:

- Read pointer: Scan through elements
- Write pointer: Track where to place elements
- Efficient for partitioning and rearranging

### 3. Maintaining Relative Order

Preserving the original order of elements:

- Can't use sorting if order matters
- Use stable algorithms
- Track positions carefully

---

## 🔧 Common Patterns

### Pattern 1: Partition Array

```typescript
// Move elements matching a condition to one side
function partition(arr: number[], condition: (n: number) => boolean): void {
  let writeIndex = 0;

  // First pass: collect elements matching condition
  for (const item of arr) {
    if (condition(item)) {
      arr[writeIndex++] = item;
    }
  }

  // Second pass: fill remaining positions
  // (depends on problem requirements)
}
```

### Pattern 2: Two-Pointer Swap

```typescript
// Swap elements based on condition
function twoPointerSwap(
  arr: number[],
  condition: (n: number) => boolean,
): void {
  let left = 0;

  for (let right = 0; right < arr.length; right++) {
    if (condition(arr[right])) {
      if (left !== right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];
      }
      left++;
    }
  }
}
```

### Pattern 3: Remove/Replace Elements

```typescript
// Remove elements matching condition
function removeElements(arr: number[], target: number): number {
  let writeIndex = 0;

  for (const item of arr) {
    if (item !== target) {
      arr[writeIndex++] = item;
    }
  }

  return writeIndex; // New length
}
```

---

## 📚 Learning Path

1. **Start with Move Zeroes**
   - Learn basic two-pointer technique
   - Understand in-place modification
   - Practice maintaining order

2. **Understand Edge Cases**
   - Empty arrays
   - Arrays with one element
   - All elements matching condition
   - No elements matching condition

3. **Optimize for Performance**
   - Minimize write operations
   - Single-pass vs. multi-pass
   - Trade-offs between clarity and efficiency

---

## 🎓 Interview Tips

### Before Coding

1. Clarify requirements:
   - In-place modification required?
   - Must maintain relative order?
   - What's the expected output?

2. Discuss approach:
   - Start with brute force
   - Identify optimization opportunities
   - Explain trade-offs

3. Consider edge cases:
   - Empty array
   - Single element
   - All elements same
   - Already in target state

### While Coding

1. Use clear variable names
2. Comment complex logic
3. Handle edge cases first
4. Test with examples

### After Coding

1. Analyze complexity
2. Test with examples
3. Discuss optimizations
4. Explain trade-offs

---

## 🚀 Related Topics

- **Two Pointers**: Fast/slow pointers, opposite-end pointers
- **In-Place Algorithms**: Space-efficient modifications
- **Array Partitioning**: Dutch National Flag, QuickSort partition
- **Stable Algorithms**: Maintaining relative order
- **Write Optimization**: Minimizing array writes

---

## 📊 Complexity Guide

| Approach         | Time | Space | Writes | Best For       |
| ---------------- | ---- | ----- | ------ | -------------- |
| Two-Pass         | O(n) | O(1)  | O(n)   | Simple, clear  |
| Single-Pass Swap | O(n) | O(1)  | O(k)   | Minimal writes |
| Filter + Fill    | O(n) | O(n)  | O(n)   | Not in-place   |

**Legend:**

- n = array length
- k = elements to move

---

## 🔗 Additional Resources

- [Two Pointer Technique](https://leetcode.com/articles/two-pointer-technique/)
- [Array In-Place Algorithms](https://www.geeksforgeeks.org/in-place-algorithm/)
- [Time-Space Trade-offs](https://en.wikipedia.org/wiki/Space%E2%80%93time_tradeoff)

---

## 📈 Progress Tracker

Track your progress through these challenges:

- [ ] Move Zeroes
  - [ ] Understand problem
  - [ ] Implement two-pass solution
  - [ ] Implement optimal solution
  - [ ] Pass all test cases
  - [ ] Understand complexity

---

## 🎯 Next Steps

After mastering these basics:

1. **Remove Element** (LeetCode #27)
2. **Remove Duplicates from Sorted Array** (LeetCode #26)
3. **Sort Colors** (LeetCode #75) - Dutch National Flag
4. **Squares of a Sorted Array** (LeetCode #977)

---

Happy coding! 🚀
