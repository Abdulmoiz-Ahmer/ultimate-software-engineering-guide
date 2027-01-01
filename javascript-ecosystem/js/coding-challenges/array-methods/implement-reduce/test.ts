/**
 * Test Suite for Array.prototype.myReduce()
 * 
 * Run this file to verify the implementation works correctly
 */

// Import the implementation (or paste it here)
declare interface Array<T> {
  myReduce(
    callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: T[]) => T
  ): T;
  myReduce(
    callbackfn: (previousValue: T, currentValue: T, currentIndex: number, array: T[]) => T,
    initialValue: T
  ): T;
  myReduce<U>(
    callbackfn: (previousValue: U, currentValue: T, currentIndex: number, array: T[]) => U,
    initialValue: U
  ): U;
}

Array.prototype.myReduce = function <T, U>(
  this: T[],
  callbackfn: (
    previousValue: T | U,
    currentValue: T,
    currentIndex: number,
    array: T[]
  ) => T | U,
  ...args: [] | [U]
): T | U {
  const hasInitialValue = args.length > 0;

  if (this.length === 0 && !hasInitialValue) {
    throw new TypeError('Reduce of empty array with no initial value');
  }

  let startIndex: number;
  let accumulator: T | U;

  if (hasInitialValue) {
    startIndex = 0;
    accumulator = args[0];
  } else {
    startIndex = 0;
    while (startIndex < this.length && !(startIndex in this)) {
      startIndex++;
    }
    if (startIndex >= this.length) {
      throw new TypeError('Reduce of empty array with no initial value');
    }
    accumulator = this[startIndex];
    startIndex++;
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callbackfn(accumulator, this[i], i, this);
    }
  }

  return accumulator;
};

// ============================================================================
// TEST SUITE
// ============================================================================

interface TestResult {
  name: string;
  passed: boolean;
  error?: string;
}

const results: TestResult[] = [];

function test(name: string, fn: () => void) {
  try {
    fn();
    results.push({ name, passed: true });
    console.log(`✓ ${name}`);
  } catch (error) {
    results.push({ name, passed: false, error: String(error) });
    console.log(`✗ ${name}`);
    console.log(`  Error: ${error}`);
  }
}

function assertEquals<T>(actual: T, expected: T, message?: string) {
  if (actual !== expected) {
    throw new Error(
      message || `Expected ${expected} but got ${actual}`
    );
  }
}

function assertDeepEquals<T>(actual: T, expected: T, message?: string) {
  const actualStr = JSON.stringify(actual);
  const expectedStr = JSON.stringify(expected);
  if (actualStr !== expectedStr) {
    throw new Error(
      message || `Expected ${expectedStr} but got ${actualStr}`
    );
  }
}

function assertThrows(fn: () => void, expectedMessage?: string) {
  try {
    fn();
    throw new Error('Expected function to throw but it did not');
  } catch (error) {
    if (error instanceof Error && error.message === 'Expected function to throw but it did not') {
      throw error;
    }
    if (expectedMessage && error instanceof Error) {
      if (!error.message.includes(expectedMessage)) {
        throw new Error(
          `Expected error message to include "${expectedMessage}" but got "${error.message}"`
        );
      }
    }
  }
}

console.log('\n=== Array.prototype.myReduce() Test Suite ===\n');

// Basic functionality tests
test('sum of numbers without initial value', () => {
  const result = [1, 2, 3, 4].myReduce((sum, num) => sum + num);
  assertEquals(result, 10);
});

test('sum of numbers with initial value', () => {
  const result = [1, 2, 3, 4].myReduce((sum, num) => sum + num, 0);
  assertEquals(result, 10);
});

test('product of numbers', () => {
  const result = [1, 2, 3, 4].myReduce((product, num) => product * num);
  assertEquals(result, 24);
});

test('finding maximum', () => {
  const result = [5, 2, 9, 1, 7].myReduce((max, num) => Math.max(max, num));
  assertEquals(result, 9);
});

test('finding minimum', () => {
  const result = [5, 2, 9, 1, 7].myReduce((min, num) => Math.min(min, num));
  assertEquals(result, 1);
});

// Type transformation tests
test('array to object transformation', () => {
  const result = ['a', 'b', 'c'].myReduce<Record<string, number>>(
    (obj, item, index) => {
      obj[item] = index;
      return obj;
    },
    {}
  );
  assertDeepEquals(result, { a: 0, b: 1, c: 2 });
});

test('flatten nested arrays', () => {
  const result = [[1, 2], [3, 4], [5]].myReduce((flat, arr) => flat.concat(arr), []);
  assertDeepEquals(result, [1, 2, 3, 4, 5]);
});

test('count occurrences', () => {
  const result = ['a', 'b', 'a', 'c', 'b', 'a'].myReduce<Record<string, number>>(
    (counts, letter) => {
      counts[letter] = (counts[letter] || 0) + 1;
      return counts;
    },
    {}
  );
  assertDeepEquals(result, { a: 3, b: 2, c: 1 });
});

// Edge cases
test('single element without initial value', () => {
  const result = [5].myReduce((sum, num) => sum + num);
  assertEquals(result, 5);
});

test('single element with initial value', () => {
  const result = [5].myReduce((sum, num) => sum + num, 10);
  assertEquals(result, 15);
});

test('empty array with initial value', () => {
  const result = [].myReduce((sum, num) => sum + num, 0);
  assertEquals(result, 0);
});

test('empty array without initial value throws error', () => {
  assertThrows(
    () => [].myReduce((sum, num) => sum + num),
    'Reduce of empty array with no initial value'
  );
});

// Sparse array tests
test('sparse array with initial value', () => {
  const sparse = [1, , 3, , 5];
  const result = sparse.myReduce((sum, num) => sum + num, 0);
  assertEquals(result, 9); // Should skip empty slots
});

test('sparse array without initial value', () => {
  const sparse = [, , 1, 2, 3];
  const result = sparse.myReduce((sum, num) => sum + num);
  assertEquals(result, 6); // Should use first valid element (1)
});

test('sparse array starting with empty slots', () => {
  const sparse = [, , 5, 10];
  const result = sparse.myReduce((sum, num) => sum + num);
  assertEquals(result, 15);
});

test('sparse array with multiple empty slots', () => {
  const sparse = [, , , 1, , 2, , 3];
  const result = sparse.myReduce((sum, num) => sum + num);
  assertEquals(result, 6);
});

test('array with only empty slots throws error', () => {
  assertThrows(
    () => [, , , ,].myReduce((sum, num) => sum + num),
    'Reduce of empty array with no initial value'
  );
});

test('sparse array with only empty slots and initial value', () => {
  const sparse = [, , , ,];
  const result = sparse.myReduce((sum, num) => sum + num, 0);
  assertEquals(result, 0);
});

// Callback parameters test
test('callback receives correct parameters', () => {
  const params: Array<[number, number, number, number[]]> = [];
  const arr = [1, 2, 3];
  
  arr.myReduce((acc, curr, idx, array) => {
    params.push([acc, curr, idx, array]);
    return acc + curr;
  });
  
  // First call: acc=1 (first element), curr=2, idx=1
  assertEquals(params[0][0], 1);
  assertEquals(params[0][1], 2);
  assertEquals(params[0][2], 1);
  assertDeepEquals(params[0][3], [1, 2, 3]);
  
  // Second call: acc=3 (1+2), curr=3, idx=2
  assertEquals(params[1][0], 3);
  assertEquals(params[1][1], 3);
  assertEquals(params[1][2], 2);
  assertDeepEquals(params[1][3], [1, 2, 3]);
});

test('callback with initial value receives correct parameters', () => {
  const params: Array<[number, number, number, number[]]> = [];
  const arr = [1, 2, 3];
  
  arr.myReduce((acc, curr, idx, array) => {
    params.push([acc, curr, idx, array]);
    return acc + curr;
  }, 0);
  
  // First call: acc=0 (initial), curr=1, idx=0
  assertEquals(params[0][0], 0);
  assertEquals(params[0][1], 1);
  assertEquals(params[0][2], 0);
  
  // Second call: acc=1 (0+1), curr=2, idx=1
  assertEquals(params[1][0], 1);
  assertEquals(params[1][1], 2);
  assertEquals(params[1][2], 1);
  
  // Third call: acc=3 (1+2), curr=3, idx=2
  assertEquals(params[2][0], 3);
  assertEquals(params[2][1], 3);
  assertEquals(params[2][2], 2);
});

// Special values tests
test('reduce with undefined as initial value', () => {
  const result = [1, 2, 3].myReduce((acc, num) => (acc ?? 0) + num, undefined);
  assertEquals(result, 6);
});

test('reduce with null as initial value', () => {
  const result = [1, 2, 3].myReduce<number | null>((acc, num) => (acc ?? 0) + num, null);
  assertEquals(result, 6);
});

test('reduce with 0 as initial value', () => {
  const result = [1, 2, 3].myReduce((sum, num) => sum + num, 0);
  assertEquals(result, 6);
});

test('reduce with empty string as initial value', () => {
  const result = [1, 2, 3].myReduce<string>((str, num) => str + num, '');
  assertEquals(result, '123');
});

// Complex use cases
test('grouping objects by property', () => {
  const people = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 },
    { name: 'Charlie', age: 25 }
  ];
  
  const byAge = people.myReduce<Record<number, typeof people>>(
    (groups, person) => {
      const age = person.age;
      if (!groups[age]) groups[age] = [];
      groups[age].push(person);
      return groups;
    },
    {}
  );
  
  assertEquals(byAge[25].length, 2);
  assertEquals(byAge[30].length, 1);
  assertEquals(byAge[25][0].name, 'Alice');
});

test('pipeline of operations', () => {
  const result = [1, 2, 3, 4, 5].myReduce(
    (acc, num) => {
      if (num % 2 === 0) {
        acc.push(num * num);
      }
      return acc;
    },
    [] as number[]
  );
  assertDeepEquals(result, [4, 16]);
});

test('string concatenation', () => {
  const result = ['Hello', ' ', 'World', '!'].myReduce((str, word) => str + word);
  assertEquals(result, 'Hello World!');
});

test('deep object merge', () => {
  const objects = [
    { a: 1, b: 2 },
    { b: 3, c: 4 },
    { c: 5, d: 6 }
  ];
  
  const merged = objects.myReduce((acc, obj) => ({ ...acc, ...obj }), {});
  assertDeepEquals(merged, { a: 1, b: 3, c: 5, d: 6 });
});

// Performance edge case
test('large array sum', () => {
  const large = Array.from({ length: 10000 }, (_, i) => i + 1);
  const result = large.myReduce((sum, num) => sum + num, 0);
  assertEquals(result, 50005000); // Sum of 1 to 10000
});

// Print summary
console.log('\n=== Test Summary ===\n');
const passed = results.filter(r => r.passed).length;
const failed = results.filter(r => !r.passed).length;
const total = results.length;

console.log(`Total Tests: ${total}`);
console.log(`Passed: ${passed} ✓`);
console.log(`Failed: ${failed} ✗`);
console.log(`Success Rate: ${((passed / total) * 100).toFixed(2)}%`);

if (failed > 0) {
  console.log('\nFailed Tests:');
  results.filter(r => !r.passed).forEach(r => {
    console.log(`  - ${r.name}`);
    if (r.error) {
      console.log(`    ${r.error}`);
    }
  });
}

console.log('\n');

// Exit with appropriate code
process.exit(failed > 0 ? 1 : 0);
