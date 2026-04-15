// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  { a: 11, b: 2, action: Action.Subtract, expected: 9 },
  { a: 3, b: 1, action: Action.Subtract, expected: 2 },
  { a: 23, b: 4, action: Action.Subtract, expected: 19 },
  { a: 10, b: 4, action: Action.Multiply, expected: 40 },
  { a: 3, b: 4, action: Action.Multiply, expected: 12 },
  { a: 12, b: 4, action: Action.Multiply, expected: 48 },
  { a: 4, b: 4, action: Action.Divide, expected: 1 },
  { a: 32, b: 4, action: Action.Divide, expected: 8 },
  { a: 25, b: 5, action: Action.Divide, expected: 5 },
  { a: 2, b: 2, action: Action.Exponentiate, expected: 4 },
  { a: 3, b: 3, action: Action.Exponentiate, expected: 27 },
  { a: 5, b: 2, action: Action.Exponentiate, expected: 25 },
  { a: 5, b: 2, action: 'invalid', expected: null },
  { a: 5, b: 'invalid', action: Action.Exponentiate, expected: null },
  { a: 'invalid', b: 3, action: Action.Add, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'calculation: $a $action $b)',
    ({ a, b, action, expected }) => {
      if (expected === null) {
        expect(simpleCalculator({ a, b, action })).toBeNull();
      } else {
        expect(simpleCalculator({ a, b, action })).toBe(expected);
      }
    },
  );
});
