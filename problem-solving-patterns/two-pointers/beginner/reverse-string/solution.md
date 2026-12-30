# Solution: Reverse String

## Problem Statement

Write a function that reverses a string given as an array of characters `s`. You must modify the array **in-place** with `O(1)` extra memory.

**Constraints:**

- `1 <= s.length <= 10^5`
- `s[i]` is a printable ASCII character.

---

## Solution Approach

This is a classic **two-pointer** problem that demonstrates the fundamental pattern of using two pointers moving toward each other from opposite ends.

---

## Two-Pointer Approach

### Strategy

1. Place one pointer (`left`) at the start of the array
2. Place another pointer (`right`) at the end of the array
3. Swap the characters at these two positions
4. Move `left` forward and `right` backward
5. Repeat until the pointers meet or cross

This approach naturally handles both **even** and **odd** length arrays:
- **Even length:** Pointers meet and cross after swapping all pairs
- **Odd length:** Middle element stays in place (no swap needed)

---

## Step-by-Step Solution Construction

### Step 1: Initialize Two Pointers

```typescript
let left = 0;              // Start of array
let right = s.length - 1;  // End of array
```

**Why `s.length - 1`?**  
Array indices are 0-based, so the last element is at index `length - 1`.

---

### Step 2: Loop While Pointers Haven't Met

```typescript
while (left < right) {
    // Swap and move pointers
}
```

**Why `left < right` and not `left <= right`?**

- When `left === right`, they point to the same element (middle of odd-length array)
- No need to swap an element with itself
- When `left > right`, we've processed the entire array

**Example with 5 elements:**
```
Initial:  [h, e, l, l, o]
           ↑           ↑
         left        right

After swap 1: [o, e, l, l, h]
                  ↑     ↑
                left  right

After swap 2: [o, l, l, e, h]
                     ↑
                  left=right (stop)
```

---

### Step 3: Swap Elements

```typescript
[s[left], s[right]] = [s[right], s[left]];
```

This uses **array destructuring** for swapping, which is equivalent to:

```typescript
// Traditional swap with temp variable
const temp = s[left];
s[left] = s[right];
s[right] = temp;
```

**How destructuring swap works:**

```typescript
[s[left], s[right]] = [s[right], s[left]];
//  ^^^^    ^^^^^^      ^^^^^^    ^^^^^^
//  dest1   dest2       src2      src1
```

The right side creates a temporary array `[s[right], s[left]]`, then destructures it back into the positions.

---

### Step 4: Move Pointers

```typescript
left++;   // Move toward the center from left
right--;  // Move toward the center from right
```

After each swap, we move both pointers one step closer to the center.

---

## Detailed Example Walkthrough

**Input:** `s = ["h", "e", "l", "l", "o"]`

| Step | left | right | Action | Array State |
|------|------|-------|--------|-------------|
| Initial | 0 | 4 | - | `["h","e","l","l","o"]` |
| 1 | 0 | 4 | Swap s[0] ↔ s[4] | `["o","e","l","l","h"]` |
| 2 | 1 | 3 | Swap s[1] ↔ s[3] | `["o","l","l","e","h"]` |
| 3 | 2 | 2 | left === right, stop | `["o","l","l","e","h"]` |

**Output:** `["o","l","l","e","h"]` ✓

---

**Input:** `s = ["H", "a", "n", "n", "a", "h"]`

| Step | left | right | Action | Array State |
|------|------|-------|--------|-------------|
| Initial | 0 | 5 | - | `["H","a","n","n","a","h"]` |
| 1 | 0 | 5 | Swap s[0] ↔ s[5] | `["h","a","n","n","a","H"]` |
| 2 | 1 | 4 | Swap s[1] ↔ s[4] | `["h","a","n","n","a","H"]` |
| 3 | 2 | 3 | Swap s[2] ↔ s[3] | `["h","a","n","n","a","H"]` |
| 4 | 3 | 2 | left > right, stop | `["h","a","n","n","a","H"]` |

**Output:** `["h","a","n","n","a","H"]` ✓

---

## Why This Works

The two-pointer approach works because:

1. **Each element is swapped exactly once** - When we swap `s[i]` with `s[j]`, we move both pointers inward, so we never revisit these positions
2. **Symmetric swapping** - Elements at opposite ends naturally end up in reversed positions
3. **Meet in the middle** - Stopping when pointers meet ensures we process exactly half the array (which is all we need)

---

## Alternative Approaches

### Approach 1: Using Extra Array (Not Allowed)

```typescript
function reverseString(s: string[]): void {
    const reversed = [];
    for (let i = s.length - 1; i >= 0; i--) {
        reversed.push(s[i]);
    }
    // Copy back to original array
    for (let i = 0; i < s.length; i++) {
        s[i] = reversed[i];
    }
}
```

**Time:** O(n), **Space:** O(n) ❌ (violates O(1) space constraint)

---

### Approach 2: Using Built-in Reverse (Not In-Place Learning)

```typescript
function reverseString(s: string[]): void {
    s.reverse();
}
```

**Time:** O(n), **Space:** O(1) ✓ (but doesn't demonstrate the pattern)

This works, but the problem is designed to teach the two-pointer pattern.

---

### Approach 3: Recursion

```typescript
function reverseString(s: string[]): void {
    function reverse(left: number, right: number): void {
        if (left >= right) return;
        [s[left], s[right]] = [s[right], s[left]];
        reverse(left + 1, right - 1);
    }
    reverse(0, s.length - 1);
}
```

**Time:** O(n), **Space:** O(n) ❌ (call stack uses O(n) space)

---

## Time and Space Complexity

### Time Complexity: O(n)

- We iterate through half the array: `n/2` swaps
- Each swap operation is O(1)
- Total: O(n/2) = **O(n)**

### Space Complexity: O(1)

- Only use two pointer variables (`left` and `right`)
- Constant space regardless of input size
- No auxiliary data structures
- Swapping uses a temporary variable (or destructuring), which is O(1)

---

## Edge Cases

### Edge Case 1: Single Character

```typescript
Input: ["a"]
Output: ["a"]
```

The loop never executes because `left (0) === right (0)` from the start.

---

### Edge Case 2: Two Characters

```typescript
Input: ["a", "b"]
Output: ["b", "a"]
```

One swap: `s[0] ↔ s[1]`, then `left (1) > right (0)`, loop ends.

---

### Edge Case 3: Palindrome

```typescript
Input: ["r", "a", "c", "e", "c", "a", "r"]
Output: ["r", "a", "c", "e", "c", "a", "r"]
```

Same result, but still performs all swaps (not optimized for palindromes).

---

### Edge Case 4: All Same Characters

```typescript
Input: ["a", "a", "a", "a"]
Output: ["a", "a", "a", "a"]
```

Performs swaps, but result looks unchanged.

---

## Common Mistakes

### ❌ Mistake 1: Off-by-One Error

```typescript
let right = s.length; // Wrong! Should be s.length - 1
```

This would try to access `s[length]`, which is `undefined`.

---

### ❌ Mistake 2: Using <= Instead of <

```typescript
while (left <= right) { // Unnecessary extra check
    [s[left], s[right]] = [s[right], s[left]];
    left++;
    right--;
}
```

When `left === right`, we'd swap an element with itself (harmless but inefficient).

---

### ❌ Mistake 3: Creating a New Array

```typescript
function reverseString(s: string[]): void {
    s = s.reverse(); // Wrong! Doesn't modify the original array
}
```

Reassigning `s` doesn't modify the original array passed by reference.

---

### ❌ Mistake 4: Forgetting to Move Pointers

```typescript
while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    // Missing: left++; right--;
}
```

Infinite loop! Pointers never move.

---

## Why Two Pointers is Optimal

**Comparison of approaches:**

| Approach | Time | Space | In-Place? |
|----------|------|-------|-----------|
| Two Pointers | O(n) | O(1) | ✅ Yes |
| Extra Array | O(n) | O(n) | ❌ No |
| Recursion | O(n) | O(n) | ⚠️ Yes, but stack space |
| Built-in .reverse() | O(n) | O(1) | ✅ Yes |

The two-pointer approach is optimal because it achieves:
- **Linear time** - Can't do better than O(n) since we must touch each element
- **Constant space** - Only uses two variables
- **In-place** - Modifies the original array
- **Clear logic** - Easy to understand and implement

---

## Related Problems

- **Reverse Words in a String** - Reverse word order, not characters
- **Valid Palindrome** - Two pointers to check if string reads same forwards/backwards
- **Reverse String II** - Reverse every 2k characters
- **Reverse Vowels of a String** - Only reverse vowels, keep consonants in place
- **Reverse Linked List** - Same pattern applied to linked lists

---

## Summary

The Reverse String problem is a perfect introduction to the **two-pointer pattern**. It demonstrates:

✅ **Opposite-direction pointers** - Starting from both ends  
✅ **In-place modification** - No extra space needed  
✅ **Symmetric operations** - Swapping elements at mirrored positions  
✅ **Meeting condition** - Stopping when pointers meet

This fundamental pattern appears in many problems and is essential to master for coding interviews!
