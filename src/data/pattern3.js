// Pattern 3 — Two Pointers
const q = (id, title, input, expected, note = '') => ({ id, title, input, expected, note })
const L1 = 'Level 1 · Basic', L2 = 'Level 2 · Pair Searching', L3 = 'Level 3 · Three Pointers', L4 = 'Level 4 · Advanced'

export const pattern3 = {
  id: 'p3',
  name: 'Two Pointers',
  blurb: 'Two indices moving through the data (from both ends, or one behind the other) to avoid nested loops.',
  problems: [
    {
      ...q(1, 'Reverse an Array Using Two Pointers', '[1, 2, 3, 4, 5]', '[5, 4, 3, 2, 1]', L1),
      solutions: [
        {
          title: 'Two pointers (while loop)',
          code: `void main() {
  List<int> numbers = [14, 20, 30, 40, 50];

  int left = 0;
  int right = numbers.length - 1;

  while (left < right) {
    // Swap the values
    int temp = numbers[left];
    numbers[left] = numbers[right];
    numbers[right] = temp;

    // Move pointers
    left++;
    right--;
  }

  print(numbers);
}`,
        },
        {
          title: 'Iteration with a loop',
          code: `void main() {
  List<int> numbers = [10, 20, 30, 40, 50];

  for (int i = numbers.length - 1; i >= 0; i--) {
    print(numbers[i]);
  }
}`,
        },
      ],
    },
    q(2, 'Check Whether an Array Is a Palindrome', '[1, 2, 3, 2, 1]', 'true', L1),
    q(3, 'Check Whether a String Is a Palindrome', '"racecar"', 'true', L1),
    q(4, 'Find a Pair With a Given Sum in a Sorted Array', 'Numbers: [1, 2, 4, 6, 8, 9], Target: 10', '[2, 8]', L1),
    q(5, 'Find a Pair With a Given Difference in a Sorted Array', 'Numbers: [1, 2, 3, 4, 6, 8], Difference: 3', '[(1, 4), (3, 6)]', L1),
    q(6, 'Remove Duplicates From a Sorted Array In-Place', '[1, 1, 2, 2, 3, 3, 4, 5, 5]', 'Length: 5, Array: [1, 2, 3, 4, 5]', L1),
    q(7, 'Move All Zeros to the End In-Place', '[0, 1, 0, 3, 12]', '[1, 3, 12, 0, 0]', L1),
    q(8, 'Remove a Given Element In-Place', 'Numbers: [3, 2, 2, 3, 4, 2], Target: 2', 'Length: 3, Array: [3, 3, 4]', L1),

    q(9, 'Find All Unique Pairs With a Given Sum in a Sorted Array', 'Numbers: [1, 2, 3, 4, 5, 6, 7], Target: 8', '[(1, 7), (2, 6), (3, 5)]', L2),
    q(10, 'Find All Unique Pairs With a Given Difference', 'Numbers: [1, 2, 3, 4, 5, 6], Difference: 2', '[(1, 3), (2, 4), (3, 5), (4, 6)]', L2),
    q(11, 'Find the Closest Pair to a Target Sum', 'Numbers: [1, 2, 4, 6, 8], Target: 11', '(2, 8), Sum: 10', L2),
    q(12, 'Find the Pair With the Minimum Absolute Difference', '[8, 1, 5, 12, 3]', '(1, 3), Difference: 2', L2),
    q(13, 'Find Two Numbers Whose Sum Is Closest to Zero', '[-8, -3, 1, 4, 10]', '(-3, 4), Sum: 1', L2),
    q(14, 'Find Two Numbers From Two Sorted Arrays Whose Sum Equals a Target', 'Array 1: [1, 3, 5, 7], Array 2: [2, 4, 6, 8], Target: 9', '[(1, 8), (3, 6), (5, 4), (7, 2)]', L2),
    q(15, 'Merge Two Sorted Arrays In-Place', 'Array 1: [1, 3, 5, 0, 0, 0], m: 3, Array 2: [2, 4, 6], n: 3', '[1, 2, 3, 4, 5, 6]', L2),

    q(16, 'Find Three Numbers Whose Sum Equals Zero (3Sum)', '[-1, 0, 1, 2, -1, -4]', '[[-1, -1, 2], [-1, 0, 1]]', L3),
    q(17, 'Find Three Numbers Whose Sum Equals a Target', 'Numbers: [1, 2, 3, 4, 5, 6], Target: 10', '[(1, 3, 6), (1, 4, 5), (2, 3, 5)]', L3),
    q(18, 'Find the Triplet Whose Sum Is Closest to a Target', 'Numbers: [-1, 2, 1, -4], Target: 1', '2  (Triplet: [-1, 1, 2])', L3),
    q(19, 'Find All Unique Triplets With a Given Sum', 'Numbers: [1, 2, -2, -1, 0, 2], Target: 1', '[[-2, 1, 2], [-1, 0, 2]]', L3),
    q(20, 'Sort an Array of 0s, 1s and 2s (Dutch National Flag)', '[2, 0, 2, 1, 1, 0]', '[0, 0, 1, 1, 2, 2]', L3),
    q(21, 'Partition an Array Around a Given Pivot', 'Numbers: [9, 12, 3, 5, 14, 10, 10], Pivot: 10', '[9, 3, 5, 10, 10, 12, 14]', L3),
    q(22, 'Separate Even and Odd Numbers Using Two Pointers', '[3, 8, 5, 2, 7, 4, 1, 6]', '[6, 8, 4, 2, 7, 5, 1, 3]  (any arrangement with all evens before odds is valid)', L3),

    q(23, 'Container With Most Water', '[1, 8, 6, 2, 5, 4, 8, 3, 7]', '49', L4),
    q(24, 'Trapping Rain Water', '[4, 2, 0, 3, 2, 5]', '9', L4),
    q(25, 'Find the Maximum Number of Consecutive Ones After Removing One Element', '[1, 1, 0, 1]', '3', L4),
    q(26, 'Compare Two Strings With Backspace Characters', 'String 1: "ab#c", String 2: "ad#c"', 'true', L4),
    q(27, 'Reverse Vowels in a String', '"hello"', '"holle"', L4),
    q(28, 'Check Whether a String Can Become a Palindrome by Removing At Most One Character', '"abca"', 'true', L4),
    q(29, 'Find the Minimum Length of a Subarray With Sum at Least a Target (Positive Numbers Only)', 'Numbers: [2, 3, 1, 2, 4, 3], Target: 7', '2  (Subarray: [4, 3])', L4),
    q(30, 'Find the Maximum Number of Pairs With a Given Sum in a Sorted Array', 'Numbers: [1, 1, 2, 2, 3, 3, 4, 4], Target: 5', '4  (Pairs: (1, 4), (1, 4), (2, 3), (2, 3))', L4),
  ],
}
