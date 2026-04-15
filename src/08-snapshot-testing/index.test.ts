// Uncomment the code below and write your tests
import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  // Check match by expect(...).toStrictEqual(...)
  test('should generate linked list from values 1', () => {
    const data = [5];
    const result = {
      value: 5,
      next: {
        next: null,
        value: null,
      },
    };

    expect(generateLinkedList(data)).toStrictEqual(result);
  });

  // Check match by comparison with snapshot
  test('should generate linked list from values 2', () => {
    const data = [5, 52];

    expect(generateLinkedList(data)).toMatchSnapshot();
  });
});
