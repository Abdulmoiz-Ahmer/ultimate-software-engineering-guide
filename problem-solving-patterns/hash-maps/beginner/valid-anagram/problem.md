# Valid Anagram

## Problem Statement

Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.

An **anagram** is a word or phrase formed by rearranging the letters of another word or phrase, typically using all the original letters exactly once.

### Constraints:

- `1 <= s.length, t.length <= 5 * 10^4`
- `s` and `t` consist of lowercase English letters.

### Examples:

**Example 1:**

```typescript
Input: s = "anagram", t = "nagaram"
Output: true
```

**Explanation:** Both strings contain the same characters with the same frequencies.

**Example 2:**

```typescript
Input: s = "rat", t = "car"
Output: false
```

**Explanation:** The strings contain different characters.

### Follow-up:

What if the inputs contain Unicode characters? How would you adapt your solution to such a case?
