# Solution: Valid Anagram

## Problem Statement

Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.

An **anagram** is a word or phrase formed by rearranging the letters of another word or phrase, typically using all the original letters exactly once.

**Constraints:**

- `1 <= s.length, t.length <= 5 * 10^4`
- `s` and `t` consist of lowercase English letters.

---

## Solution Approaches

Let's explore different approaches to solving this problem and determine the most efficient one.

---

### Approach 1: Sorting

One straightforward approach is to sort both strings and compare them:

1. Sort both strings alphabetically.
2. Compare the sorted strings.
3. If they're identical, the strings are anagrams.

**Implementation:**

```javascript
function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    
    const sortedS = s.split('').sort().join('');
    const sortedT = t.split('').sort().join('');
    
    return sortedS === sortedT;
}
```

**Time Complexity:** O(n log n) — dominated by the sorting step.  
**Space Complexity:** O(n) — for creating sorted string arrays.

While this works, we can optimize further using a hash map approach.

---

### Approach 2: Hash Map (Frequency Counter)

The optimal approach uses hash maps to count character frequencies:

**Process:**

1. First, check if lengths differ — if so, return `false` immediately.
2. Create two frequency maps (one for each string).
3. Count the frequency of each character in both strings.
4. Compare the frequency maps.
5. If all frequencies match, the strings are anagrams.

**Time Complexity:** O(n) — three separate O(n) passes through the strings.  
**Space Complexity:** O(1) — at most 26 characters for lowercase English letters (constant space).

---

### Approach 3: Single Hash Map (Optimized)

We can optimize further by using a single hash map:

1. Check if lengths differ.
2. Create one frequency map for string `s`.
3. While iterating through string `t`, decrement counts.
4. If any count goes negative or a character is missing, return `false`.

**Implementation:**

```javascript
function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    
    const charCount = {};
    
    // Count characters in s
    for (const char of s) {
        charCount[char] = (charCount[char] || 0) + 1;
    }
    
    // Decrement counts using t
    for (const char of t) {
        if (!charCount[char]) return false;
        charCount[char]--;
    }
    
    return true;
}
```

This reduces space usage slightly and simplifies the comparison logic.

---

## Step-by-Step Solution Construction (Two Hash Maps)

Let's build the solution step by step using the two hash maps approach (your solution):

#### Step 1: Early Exit Check

```javascript
if (s.length !== t.length) {
    return false;
}
```

If the strings have different lengths, they cannot be anagrams. This optimization avoids unnecessary computation.

#### Step 2: Initialize Frequency Maps

```javascript
const sdict = {};
const tdict = {};
```

Create two objects to store character frequencies for each string.

#### Step 3: Count Frequencies in First String

```javascript
for (const char of s) {
    sdict[char] = (sdict[char] || 0) + 1;
}
```

Iterate through string `s` and count how many times each character appears. The expression `(sdict[char] || 0) + 1` handles the case where the character hasn't been seen yet (initializes to 0, then adds 1).

#### Step 4: Count Frequencies in Second String

```javascript
for (const char of t) {
    tdict[char] = (tdict[char] || 0) + 1;
}
```

Do the same for string `t`.

#### Step 5: Compare Frequency Maps

```javascript
for (const key in sdict) {
    if (sdict[key] !== tdict[key]) {
        return false;
    }
}
```

Iterate through the keys in the first frequency map and compare counts. If any character has a different frequency (or doesn't exist in `tdict`), the strings are not anagrams.

#### Step 6: Return True

```javascript
return true;
```

If all frequencies match, the strings are anagrams.

---

## Solution Summary

1. **Early exit:** Check if lengths differ.
2. **Build frequency maps:** Count character occurrences in both strings.
3. **Compare frequencies:** Ensure all characters have matching counts.
4. **Return result:** True if all frequencies match, false otherwise.

This approach efficiently determines if two strings are anagrams using hash maps for O(n) time complexity.

---

## Time Complexity

**O(n)** where `n` is the length of the strings.

- Building the first frequency map: O(n)
- Building the second frequency map: O(n)
- Comparing the maps: O(k) where k is the number of unique characters (at most 26 for lowercase English letters)
- Overall: O(n) + O(n) + O(k) = O(n)

---

## Space Complexity

**O(1)** — constant space (or O(k) where k is the character set size).

Since we're dealing with lowercase English letters, the hash maps will have at most 26 entries each, which is constant space. If the problem involved Unicode characters, the space complexity would be O(k) where k is the number of unique characters.

---

## Alternative Solutions

### Using Array Instead of Hash Map

For lowercase English letters, we can use an array of size 26:

```javascript
function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    
    const count = new Array(26).fill(0);
    
    for (let i = 0; i < s.length; i++) {
        count[s.charCodeAt(i) - 97]++; // 'a' is 97 in ASCII
        count[t.charCodeAt(i) - 97]--;
    }
    
    return count.every(c => c === 0);
}
```

This is slightly more efficient in practice but less flexible for Unicode characters.

---

## Follow-up: Unicode Characters

**Question:** What if the inputs contain Unicode characters?

**Answer:** The hash map approach naturally handles Unicode characters because JavaScript objects can use any string as a key. The array approach would not work since we can't predict the range of Unicode characters.

For Unicode:

```javascript
function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    
    const charCount = new Map();
    
    for (const char of s) {
        charCount.set(char, (charCount.get(char) || 0) + 1);
    }
    
    for (const char of t) {
        const count = charCount.get(char);
        if (!count) return false;
        charCount.set(char, count - 1);
    }
    
    return true;
}
```

Using `Map` instead of plain objects can provide better performance and cleaner syntax for Unicode handling.

---

## Edge Cases

- Empty strings: `s = "", t = ""` → `true`
- Single character: `s = "a", t = "a"` → `true`
- Different lengths: `s = "abc", t = "ab"` → `false`
- Same characters, different frequency: `s = "aab", t = "abb"` → `false`
- Case sensitivity: `s = "Ab", t = "aB"` → `false` (different characters)

---

## Summary

The hash map frequency counting approach provides an optimal O(n) solution with constant space for limited character sets. It's intuitive, efficient, and naturally extends to handle Unicode characters, making it the preferred solution for this problem.
