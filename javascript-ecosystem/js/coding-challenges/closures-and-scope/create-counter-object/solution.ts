/**
 * Creates a counter object with a count property that increments on each access.
 * The count property cannot be overwritten by assignment.
 * 
 * @returns An object with a getter for count that auto-increments
 */
function createCounter(): { count: number } {
  // Private variable enclosed in closure - not accessible from outside
  let count: number = 0;
  
  return {
    // Getter: runs every time counter.count is accessed
    get count() {
      // Post-increment: returns current value, then increments
      return count++;
    }
    // Note: No setter defined, so assignments are silently ignored
  };
}

// Example usage:
const counter = createCounter();
console.log(counter.count); // 0
console.log(counter.count); // 1
console.log(counter.count); // 2
counter.count = 100;         // Ignored - no setter defined
console.log(counter.count); // 3

export { createCounter };
