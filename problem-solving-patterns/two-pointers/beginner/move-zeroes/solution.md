# Move Zeroes - Quick Reference Cheat Sheet

## 🎯 Problem

Move all zeros to the end, maintain order, do it in-place.

**Input:** `[0,1,0,3,12]`  
**Output:** `[1,3,12,0,0]`

---

## 💻 Solutions

### 1. Two-Pass (Your Solution)

```typescript
function moveZeroes(nums: number[]): void {
  let index = 0;
  
  // Move non-zeros front
  for (const num of nums) {
    if (num !== 0) {
      nums[index++] = num;
    }
  }
  
  // Fill rest with zeros
  while (index < nums.length) {
    nums[index++] = 0;
  }
}
```

**Complexity:** O(n) time, O(1) space  
**Best for:** Clarity and simplicity

---

### 2. Optimal Swap

```typescript
function moveZeroes(nums: number[]): void {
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

**Complexity:** O(n) time, O(1) space  
**Best for:** Minimal writes

---

### 3. Snowball

```typescript
function moveZeroes(nums: number[]): void {
  let snowball = 0;
  
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 0) {
      snowball++;
    } else if (snowball > 0) {
      nums[i - snowball] = nums[i];
      nums[i] = 0;
    }
  }
}
```

**Complexity:** O(n) time, O(1) space  
**Best for:** Creative thinking

---

## 📊 Comparison

| Feature | Two-Pass | Swap | Snowball |
|---------|----------|------|----------|
| Passes | 2 | 1 | 1 |
| Writes | O(n) | O(k) | O(k) |
| Code Lines | 10 | 9 | 9 |
| Difficulty | ⭐ | ⭐⭐ | ⭐⭐ |
| Clarity | ⭐⭐⭐ | ⭐⭐ | ⭐⭐ |

---

## 🧪 Quick Tests

```typescript
// Basic
[0,1,0,3,12] → [1,3,12,0,0] ✓

// Edge cases
[0] → [0] ✓
[1] → [1] ✓
[1,2,3] → [1,2,3] ✓
[0,0,0] → [0,0,0] ✓

// Positions
[0,0,1,2] → [1,2,0,0] ✓
[1,2,0,0] → [1,2,0,0] ✓
[0,1,0,2] → [1,2,0,0] ✓
```

---

## ⚠️ Common Mistakes

```typescript
// ❌ Wrong - creates new array
nums = nums.filter(x => x !== 0).concat(zeros);

// ❌ Wrong - breaks order
nums.sort((a,b) => a === 0 ? 1 : -1);

// ❌ Wrong - unnecessary check
while (index < nums.length) {
  if (nums[index] !== 0) {  // Not needed!
    nums[index] = 0;
  }
  index++;
}

// ✅ Right
while (index < nums.length) {
  nums[index++] = 0;
}
```

---

## 🎓 Key Concepts

1. **In-place** = O(1) space
2. **Two-pointer** = read + write pointers
3. **Maintain order** = stable algorithm
4. **Write optimization** = minimize operations

---

## 💡 Interview Script

**"I'll use a two-pointer approach with two passes:**

1. **First pass:** Move all non-zeros to the front using a write pointer
2. **Second pass:** Fill remaining positions with zeros
3. **Complexity:** O(n) time, O(1) space
4. **This maintains relative order and modifies in-place"**

---

## 🔧 Template

```typescript
function moveElements(nums: number[], target: number): void {
  let write = 0;
  
  // Phase 1: Move non-target elements
  for (const num of nums) {
    if (num !== target) {
      nums[write++] = num;
    }
  }
  
  // Phase 2: Fill with target
  while (write < nums.length) {
    nums[write++] = target;
  }
}
```

---

## 📈 Complexity

**Time:** O(n)
- Each element visited once (or twice in two-pass)

**Space:** O(1)
- Only pointer variables, no extra arrays

**Writes:** O(n) or O(k) depending on approach

---

## 🎯 Related Patterns

```typescript
// Remove element
function removeElement(nums: number[], val: number): number {
  let write = 0;
  for (const num of nums) {
    if (num !== val) nums[write++] = num;
  }
  return write;
}

// Partition array
function partition(nums: number[], predicate: (n: number) => boolean): void {
  let write = 0;
  for (const num of nums) {
    if (predicate(num)) nums[write++] = num;
  }
}
```

---

## 🔗 Similar Problems

- **Remove Element** (LC #27)
- **Remove Duplicates** (LC #26)
- **Sort Colors** (LC #75)
- **Squares of Sorted Array** (LC #977)

---

## ✅ Checklist

Before submitting:
- [ ] Modifies in-place (no new array)
- [ ] Maintains relative order
- [ ] O(n) time complexity
- [ ] O(1) space complexity
- [ ] Handles edge cases
- [ ] Clean, readable code

---

Print this for quick reference! 📄✨

