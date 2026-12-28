/**
 * Determines if string t is an anagram of string s.
 * Two strings are anagrams if they contain the same characters with the same frequencies.
 * 
 * @param {string} s - The first string
 * @param {string} t - The second string to compare
 * @returns {boolean} - True if t is an anagram of s, false otherwise
 */
function isAnagram(s: string, t: string): boolean {
    // Early return: if lengths differ, they cannot be anagrams
    if (s.length !== t.length) {
        return false;
    }

    // Create frequency maps for both strings
    const sdict: Record<string, number> = {};
    const tdict: Record<string, number> = {};

    // Count character frequencies in string s
    for (const char of s) {
        sdict[char] = (sdict[char] || 0) + 1;
    }

    // Count character frequencies in string t
    for (const char of t) {
        tdict[char] = (tdict[char] || 0) + 1;
    }

    // Compare frequency maps
    // If any character has different frequency, not an anagram
    for (const key in sdict) {
        if (sdict[key] !== tdict[key]) {
            return false;
        }
    }

    // All characters have matching frequencies
    return true;
}

export { isAnagram };
