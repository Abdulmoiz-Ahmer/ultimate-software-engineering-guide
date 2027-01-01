# Move Zeroes

**LeetCode Problem #283** | **Difficulty: Easy** | **Topics: Array, Two Pointers**

---

## 📋 Problem Statement

Given an integer array `nums`, move all `0`'s to the end of it while maintaining the relative order of the non-zero elements.

**Note:** You must do this **in-place** without making a copy of the array.

---

## 💡 Examples

### Example 1
```
Input: nums = [0,1,0,3,12]
Output: [1,3,12,0,0]
```

### Example 2
```
Input: nums = [0]
Output: [0]
```

### Example 3
```
Input: nums = [1,2,3,4,5]
Output: [1,2,3,4,5]
```

---

## 🎯 Constraints

- `1 <= nums.length <= 10^4`
- `-2^31 <= nums[i] <= 2^31 - 1`

---

## 🔍 Approaches

### Approach 1: Two-Pass Solution (Your Original)

**Algorithm:**
1. First pass: Move all non-zero elements to the front
2. Second pass: Fill remaining positions with zeros

**Code:**
```typescript
function moveZeroes(nums: number[]): void {
  let index = 0;

  // First pass: collect non-zero elements
  for (const num of nums) {
    if (num !== 0) {
      nums[index++] = num;
    }
  }

  // Second pass: fill with zeros
  while (index < nums.length) {
    nums[index++] = 0;
  }
}
```

**Complexity:**
- **Time:** O(n) - Two passes through the array
- **Space:** O(1) - In-place modification
- **Write Operations:** O(n) - Every element is written at least once

**Pros:**
- ✅ Simple and easy to understand
- ✅ Clear separation of concerns
- ✅ Minimal code

**Cons:**
- ❌ Requires two passes
- ❌ May perform unnecessary writes in second pass

---

### Approach 2: Optimal Two-Pointer Swap

**Algorithm:**
1. Use two pointers: `left` (next non-zero position) and `right` (current element)
2. When we find a non-zero, swap it with the left position
3. Only swap if pointers are different (optimization)

**Code:**
```typescript
function moveZeroesOptimal(nums: number[]): void {
  let left = 0;

  for (let right = 0; right < nums.length; right++) {
    if (nums[right] !== 0) {
      if (left !== right) {
        [nums[left], nums[right]] = [nums[right], nums[left]];
      }
      left++;
    }
  }
}
```

**Complexity:**
- **Time:** O(n) - Single pass through the array
- **Space:** O(1) - In-place modification
- **Write Operations:** O(k) where k is the number of non-zero elements

**Pros:**
- ✅ Single pass solution
- ✅ Minimal write operations
- ✅ Maintains order naturally through swapping

**Cons:**
- ❌ Slightly more complex logic

---

### Approach 3: Snowball Solution

**Algorithm:**
Think of zeros as a "snowball" that grows as it rolls:
1. Track the size of the zero snowball
2. When we encounter a zero, grow the snowball
3. When we encounter a non-zero, swap it with the start of the snowball

**Code:**
```typescript
function moveZeroesSnowball(nums: number[]): void {
  let snowballSize = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 0) {
      snowballSize++;
    } else if (snowballSize > 0) {
      nums[i - snowballSize] = nums[i];
      nums[i] = 0;
    }
  }
}
```

**Complexity:**
- **Time:** O(n) - Single pass
- **Space:** O(1) - In-place
- **Write Operations:** O(k) where k is the number of non-zero elements

**Pros:**
- ✅ Single pass
- ✅ Intuitive mental model
- ✅ Efficient writes

**Cons:**
- ❌ Less common pattern

---

## 📊 Approach Comparison

| Approach | Passes | Write Operations | Code Complexity | Performance |
|----------|--------|-----------------|-----------------|-------------|
| Two-Pass | 2 | O(n) | ⭐⭐⭐ Simple | ⭐⭐ Good |
| Optimal Swap | 1 | O(k) | ⭐⭐ Medium | ⭐⭐⭐ Best |
| Snowball | 1 | O(k) | ⭐⭐ Medium | ⭐⭐⭐ Best |

**Legend:** k = number of non-zero elements

---

## 🎨 Visual Walkthrough

### Two-Pass Approach

**Input:** `[0, 1, 0, 3, 12]`

**First Pass (Move Non-Zeros):**
```
index = 0
[0, 1, 0, 3, 12]  num=0  skip
 ↑

index = 0
[0, 1, 0, 3, 12]  num=1  nums[0]=1, index=1
 ↑

index = 1
[1, 1, 0, 3, 12]  num=0  skip
    ↑

index = 1
[1, 1, 0, 3, 12]  num=3  nums[1]=3, index=2
    ↑

index = 2
[1, 3, 0, 3, 12]  num=12  nums[2]=12, index=3
       ↑

After first pass: [1, 3, 12, 3, 12]
                           ↑
                        index=3
```

**Second Pass (Fill Zeros):**
```
[1, 3, 12, 0, 12]  index=3
           ↑

[1, 3, 12, 0, 0]   index=4
              ↑

Result: [1, 3, 12, 0, 0]
```

---

### Optimal Swap Approach

**Input:** `[0, 1, 0, 3, 12]`

```
left=0, right=0
[0, 1, 0, 3, 12]  nums[0]=0, skip
 L
 R

left=0, right=1
[0, 1, 0, 3, 12]  nums[1]≠0, swap(0,1), left++
 L  R
↓  ↓
[1, 0, 0, 3, 12]
    L  R

left=1, right=2
[1, 0, 0, 3, 12]  nums[2]=0, skip
    L  R

left=1, right=3
[1, 0, 0, 3, 12]  nums[3]≠0, swap(1,3), left++
    L     R
    ↓     ↓
[1, 3, 0, 0, 12]
       L     R

left=2, right=4
[1, 3, 0, 0, 12]  nums[4]≠0, swap(2,4), left++
       L     R
       ↓     ↓
[1, 3, 12, 0, 0]

Result: [1, 3, 12, 0, 0]
```

---

### Snowball Approach

**Input:** `[0, 1, 0, 3, 12]`

```
snowballSize=0, i=0
[0, 1, 0, 3, 12]  nums[0]=0, snowball++
 ↑
snowballSize=1

snowballSize=1, i=1
[0, 1, 0, 3, 12]  nums[1]≠0, swap with (i-snowball)
    ↑
↓
[1, 0, 0, 3, 12]
 ↑
swap position

snowballSize=1, i=2
[1, 0, 0, 3, 12]  nums[2]=0, snowball++
       ↑
snowballSize=2

snowballSize=2, i=3
[1, 0, 0, 3, 12]  nums[3]≠0, swap with (i-snowball)
          ↑
       ↓
[1, 3, 0, 0, 12]
    ↑
swap position

snowballSize=2, i=4
[1, 3, 0, 0, 12]  nums[4]≠0, swap with (i-snowball)
             ↑
          ↓
[1, 3, 12, 0, 0]
       ↑
swap position

Result: [1, 3, 12, 0, 0]
```

---

## 🧪 Test Cases

### Edge Cases

```typescript
// 1. Single zero
moveZeroes([0]) // [0]

// 2. Single non-zero
moveZeroes([1]) // [1]

// 3. No zeros
moveZeroes([1, 2, 3, 4, 5]) // [1, 2, 3, 4, 5]

// 4. All zeros
moveZeroes([0, 0, 0, 0]) // [0, 0, 0, 0]

// 5. Zeros at end already
moveZeroes([1, 2, 3, 0, 0]) // [1, 2, 3, 0, 0]

// 6. Zeros at beginning
moveZeroes([0, 0, 0, 1, 2]) // [1, 2, 0, 0, 0]

// 7. Alternating zeros
moveZeroes([0, 1, 0, 2, 0, 3]) // [1, 2, 3, 0, 0, 0]

// 8. Negative numbers
moveZeroes([0, -1, 0, 3, -12]) // [-1, 3, -12, 0, 0]

// 9. Large numbers
moveZeroes([0, 2147483647, 0, -2147483648]) 
// [2147483647, -2147483648, 0, 0]

// 10. Two elements
moveZeroes([0, 1]) // [1, 0]
moveZeroes([1, 0]) // [1, 0]
```

---

## 🎓 Key Concepts

### 1. In-Place Modification
- No additional arrays created
- Modify the original array directly
- Space complexity must be O(1)

### 2. Two-Pointer Technique
- Use multiple pointers to track different positions
- Common pattern for array manipulation
- One pointer for reading, another for writing

### 3. Maintaining Relative Order
- Non-zero elements must stay in the same order
- Can't sort or use other order-changing operations
- Stability is crucial

### 4. Write Operation Optimization
- Minimize unnecessary writes
- Each write operation has a cost
- Swapping is more efficient than overwriting

---

## 💭 Common Mistakes

### ❌ Mistake 1: Creating New Array
```typescript
// Wrong - violates in-place requirement
function moveZeroes(nums: number[]): void {
  const nonZeros = nums.filter(x => x !== 0);
  const zeros = nums.filter(x => x === 0);
  nums = nonZeros.concat(zeros); // This doesn't modify original!
}
```

**Fix:** Modify elements by index, not reassignment

---

### ❌ Mistake 2: Not Maintaining Order
```typescript
// Wrong - changes relative order
function moveZeroes(nums: number[]): void {
  nums.sort((a, b) => (a === 0 ? 1 : -1));
}
```

**Fix:** Use pointer-based movement, not sorting

---

### ❌ Mistake 3: Unnecessary Condition in Second Pass
```typescript
// Your original had this:
while (index < nums.length) {
  if (nums[index] !== 0) {  // Unnecessary check!
    nums[index] = 0;
  }
  index++;
}
```

**Optimized:**
```typescript
while (index < nums.length) {
  nums[index++] = 0;  // Just overwrite, no need to check
}
```

**Why?** After the first pass, all positions from `index` onwards need to be zero anyway.

---

### ❌ Mistake 4: Off-by-One Errors
```typescript
// Wrong - doesn't process last element
for (let i = 0; i < nums.length - 1; i++) {
  // ...
}
```

**Fix:** Use `i < nums.length` to include all elements

---

## 🚀 Performance Optimization

### Your Original Solution - Analysis

```typescript
function moveZeroes(nums: number[]): void {
  let index = 0;

  for (const num of nums) {
    if (num !== 0) {
      nums[index++] = num;
    }
  }

  while (index < nums.length) {
    if (nums[index] !== 0) {  // ← Can remove this check
      nums[index] = 0;
    }
    index++;
  }
}
```

**Optimization 1:** Remove unnecessary condition
```typescript
while (index < nums.length) {
  nums[index++] = 0;  // Always write 0
}
```

**Optimization 2:** Use for loop (micro-optimization)
```typescript
for (; index < nums.length; index++) {
  nums[index] = 0;
}
```

**Optimization 3:** Switch to optimal swap approach for fewer writes

---

## 📈 Complexity Analysis Deep Dive

### Two-Pass Solution

**Time Complexity:** O(n)
- First loop: n iterations
- Second loop: (n - k) iterations where k = non-zeros
- Total: n + (n - k) = 2n - k = O(n)

**Space Complexity:** O(1)
- Only `index` variable
- No extra arrays

**Write Operations:**
- First pass: k writes (non-zero elements)
- Second pass: (n - k) writes (zeros)
- Total: n writes

---

### Optimal Swap Solution

**Time Complexity:** O(n)
- Single loop: n iterations
- Each iteration: O(1) swap or skip
- Total: O(n)

**Space Complexity:** O(1)
- Only `left` and `right` variables

**Write Operations:**
- Only swaps when necessary
- Best case (sorted): 0 swaps
- Worst case (all non-zero): k swaps (3k writes for 3-step swap)
- Average: ~k swaps

---

## 🎯 Follow-Up Questions

### Q1: What if we need to move zeros to the beginning instead?

**Answer:** Reverse the logic or iterate from right to left:

```typescript
function moveZeroesToBeginning(nums: number[]): void {
  let index = nums.length - 1;

  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] !== 0) {
      nums[index--] = nums[i];
    }
  }

  while (index >= 0) {
    nums[index--] = 0;
  }
}
```

---

### Q2: What if we need to move all occurrences of a specific value?

**Answer:** Generalize the solution:

```typescript
function moveValue(nums: number[], target: number): void {
  let index = 0;

  for (const num of nums) {
    if (num !== target) {
      nums[index++] = num;
    }
  }

  while (index < nums.length) {
    nums[index++] = target;
  }
}
```

---

### Q3: Can we do it with fewer than O(n) operations?

**Answer:** No. We must examine every element at least once to determine if it's zero or not, which requires O(n) time minimum.

---

### Q4: What if we can't modify the original array?

**Answer:** Then we'd need O(n) space to create a new array:

```typescript
function moveZeroesCopy(nums: number[]): number[] {
  const nonZeros = nums.filter(x => x !== 0);
  const zeros = new Array(nums.length - nonZeros.length).fill(0);
  return [...nonZeros, ...zeros];
}
```

---

## 🔗 Related Problems

1. **Remove Element** (LeetCode #27) - Remove all occurrences of a value
2. **Remove Duplicates from Sorted Array** (LeetCode #26) - Similar two-pointer technique
3. **Sort Colors** (LeetCode #75) - Dutch National Flag problem
4. **Move All Balls to Each Box** (LeetCode #1769) - Similar concept
5. **Squares of a Sorted Array** (LeetCode #977) - Two-pointer on sorted array

---

## 💡 Interview Tips

1. **Clarify requirements:**
   - "Should I modify in-place?" (Yes)
   - "Must I maintain relative order?" (Yes)
   - "Can the array contain negative numbers?" (Yes)

2. **Start with brute force:**
   - Two-pass solution is perfectly acceptable
   - Shows you can solve the problem
   - Easy to explain and code

3. **Optimize if asked:**
   - "Can we do it in one pass?" → Optimal swap
   - "Can we minimize writes?" → Optimal swap

4. **Test edge cases:**
   - Empty array? (Constraints say 1 ≤ length)
   - All zeros
   - No zeros
   - Single element

5. **Complexity analysis:**
   - Always explain time and space complexity
   - Mention write operations if relevant

---

## 📚 Summary

Your original solution is **correct and efficient**! It uses a clean two-pass approach that's easy to understand and maintain.

**Key takeaways:**
- ✅ Two-pass solution: Simple, O(n) time, O(1) space
- ✅ Optimal swap: Single pass, fewer writes
- ✅ Remove unnecessary condition in second loop
- ✅ Both approaches are acceptable in interviews
- ✅ Trade-off: Code clarity vs. minor optimizations

**Your solution demonstrates:**
- Understanding of in-place modification
- Proper use of two-pointer technique
- Clean, readable code
- Correct handling of all cases

Great job! 🎉

