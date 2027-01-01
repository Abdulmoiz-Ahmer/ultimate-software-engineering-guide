# Two Sum II - Quick Reference

## 🎯 Problem

Find two numbers in a **sorted** array that sum to target.  
Return **1-indexed** positions.  
Must use **O(1) space**.

**Input:** `numbers = [2,7,11,15]`, `target = 9`  
**Output:** `[1,2]`

---

## 💻 Solution

### Two Pointers (Optimal) ⭐

```typescript
function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) {
      return [left + 1, right + 1]; // 1-indexed
    } else if (sum > target) {
      right--; // Decrease sum
    } else {
      left++;  // Increase sum
    }
  }

  return [];
}
```

**Complexity:** O(n) time, O(1) space

---

## 🔑 Key Insight

**Sorted array** → Use two pointers!

```
[2, 7, 11, 15], target = 9
 L          R

sum = 2 + 15 = 17 > 9  → move R left
[2, 7, 11, 15]
 L      R

sum = 2 + 11 = 13 > 9  → move R left
[2, 7, 11, 15]
 L  R

sum = 2 + 7 = 9 ✓  → found!
Return [1, 2] (1-indexed)
```

---

## 📊 Why Two Pointers?

| Sum | Action | Why |
|-----|--------|-----|
| `sum > target` | `right--` | Need smaller number |
| `sum < target` | `left++` | Need larger number |
| `sum == target` | Return | Found! |

Since array is **sorted**:
- Moving left pointer **increases** sum
- Moving right pointer **decreases** sum

---

## 🧪 Quick Tests

```typescript
twoSum([2,7,11,15], 9)      // [1,2]
twoSum([2,3,4], 6)          // [1,3]
twoSum([-1,0], -1)          // [1,2]
twoSum([1,2,3,4,5], 9)      // [4,5]
twoSum([-10,-5,-3,0], -8)   // [2,3]
```

---

## ⚠️ Common Mistakes

### ❌ Wrong - Forgetting 1-indexed

```typescript
return [left, right];  // 0-indexed ❌
```

### ✅ Right - Return 1-indexed

```typescript
return [left + 1, right + 1];  // 1-indexed ✓
```

---

### ❌ Wrong - Using HashMap (extra space)

```typescript
const map = new Map();  // O(n) space ❌
// Violates constant space requirement
```

### ✅ Right - Two pointers (constant space)

```typescript
let left = 0, right = n - 1;  // O(1) space ✓
```

---

### ❌ Wrong - Not moving pointers correctly

```typescript
if (sum > target) left++;  // Wrong direction!
```

### ✅ Right - Move in correct direction

```typescript
if (sum > target) right--;  // Decrease sum ✓
```

---

## 📈 Approaches Comparison

| Approach | Time | Space | Best For |
|----------|------|-------|----------|
| **Two Pointers** | O(n) | O(1) | ✅ This problem |
| Binary Search | O(n log n) | O(1) | When n is very large |
| HashMap | O(n) | O(n) | ❌ Violates space req |

---

## 💡 Interview Script

**"Since the array is sorted, I'll use two pointers:**

1. **Start** with left at beginning, right at end
2. **Calculate** sum of numbers[left] + numbers[right]
3. **If sum equals target:** return indices (1-indexed)
4. **If sum > target:** move right pointer left (decrease)
5. **If sum < target:** move left pointer right (increase)
6. **Complexity:** O(n) time, O(1) space"

---

## 🎯 Step-by-Step Example

```
Input: [2, 7, 11, 15], target = 9

Step 1: L=0, R=3
  sum = 2 + 15 = 17 > 9
  Move R left

Step 2: L=0, R=2  
  sum = 2 + 11 = 13 > 9
  Move R left

Step 3: L=0, R=1
  sum = 2 + 7 = 9 ✓
  Return [1, 2]
```

---

## 🔧 Template

```typescript
function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) {
      return [left + 1, right + 1];
    } else if (sum > target) {
      right--;
    } else {
      left++;
    }
  }

  return [];
}
```

---

## 🎓 Key Concepts

1. **Two Pointers** - Opposite ends moving toward each other
2. **Sorted Array** - Enables pointer movement strategy
3. **O(1) Space** - Only two pointer variables
4. **1-indexed** - Problem uses 1-based indexing

---

## 🔗 Related Problems

- **Two Sum** (LC #1) - Unsorted array, use HashMap
- **3Sum** (LC #15) - Find three numbers
- **4Sum** (LC #18) - Find four numbers
- **Valid Palindrome** - Similar two-pointer pattern

---

## ✅ Checklist

Before submitting:
- [ ] Returns 1-indexed positions (add 1 to indices)
- [ ] Uses O(1) extra space (only pointers)
- [ ] Handles negative numbers
- [ ] Left pointer starts at 0
- [ ] Right pointer starts at length - 1
- [ ] Moves pointers in correct direction

---

## 🎨 Visual

```
Sorted array allows smart pointer movement!

[2, 7, 11, 15]  target = 9
 ↑          ↑
 L          R   sum = 17 (too big)

[2, 7, 11, 15]
 ↑      ↑
 L      R       sum = 13 (too big)

[2, 7, 11, 15]
 ↑  ↑
 L  R           sum = 9 ✓ Found!
```

---

## 🆚 Two Sum vs Two Sum II

| Aspect | Two Sum | Two Sum II |
|--------|---------|------------|
| Input | Unsorted | **Sorted** |
| Approach | HashMap | **Two Pointers** |
| Time | O(n) | O(n) |
| Space | O(n) | **O(1)** |
| Indexing | 0-based | **1-based** |

---

Print this for quick reference! 📄✨
