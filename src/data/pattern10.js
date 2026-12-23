// Pattern 10 — Recursion
const q = (id, title, input, expected, note = '') => ({ id, title, input, expected, note })
const L1 = 'Level 1 · Basic', L2 = 'Level 2 · Intermediate', L3 = 'Level 3 · Arrays & Strings', L4 = 'Level 4 · Backtracking'

export const pattern10 = {
  id: 'p10',
  name: 'Recursion',
  blurb: 'A function that calls itself on a smaller problem. For each one: base case? smaller problem? what happens after the call returns?',
  problems: [
    q(1, 'Print Numbers from 1 to N', 'n = 5', '1 2 3 4 5', L1),
    q(2, 'Print Numbers from N to 1', 'n = 5', '5 4 3 2 1', L1),
    q(3, 'Find the Sum of Numbers from 1 to N', 'n = 5', '15', L1),
    q(4, 'Find the Factorial of a Number', 'n = 5', '120', L1),
    q(5, 'Find the Power of a Number', 'base = 2, exponent = 4', '16', L1),
    q(6, 'Count the Number of Digits', 'number = 5832', '4', L1),
    q(7, 'Find the Sum of Digits', 'number = 5832', '18', L1),
    q(8, 'Reverse a Number', 'number = 1234', '4321', L1),

    q(9, 'Check Whether a Number Is a Palindrome', 'number = 1221', 'true', L2),
    q(10, 'Find the Greatest Common Divisor (GCD)', 'a = 24, b = 36', '12', L2),
    q(11, 'Find the Nth Fibonacci Number (sequence: 0, 1, 1, 2, 3, 5, 8)', 'n = 6', '8', L2),
    q(12, 'Find the Sum of Array Elements', '[2, 4, 6, 8, 10]', '30', L2),
    q(13, 'Find the Largest Element in an Array', '[12, 5, 27, 8, 19]', '27', L2),
    q(14, 'Find the Smallest Element in an Array', '[12, 5, 27, 8, 19]', '5', L2),
    q(15, 'Reverse an Array Using Recursion', '[1, 2, 3, 4, 5]', '[5, 4, 3, 2, 1]', L2),
    q(16, 'Check Whether a String Is a Palindrome', '"madam"', 'true', L2),
    q(17, 'Reverse a String Using Recursion', '"hello"', '"olleh"', L2),
    q(18, 'Count Occurrences of a Target in an Array', 'numbers = [2, 4, 2, 6, 2, 8], target = 2', '3', L2),

    q(19, 'Check Whether an Array Is Sorted', '[2, 4, 6, 8, 10]', 'true', L3),
    q(20, 'Find the First Occurrence of a Target', 'numbers = [4, 2, 7, 2, 9], target = 2', '1  (index)', L3),
    q(21, 'Find the Last Occurrence of a Target', 'numbers = [4, 2, 7, 2, 9], target = 2', '3  (index)', L3),
    q(22, 'Binary Search Using Recursion', 'numbers = [1, 3, 5, 7, 9, 11], target = 7', '3  (index)', L3),
    q(23, 'Remove All Occurrences of a Character', 'text = "banana", target = "a"', '"bnn"', L3),
    q(24, 'Replace All Occurrences of a Character', 'text = "banana", oldChar = "a", newChar = "o"', '"bonono"', L3),

    q(25, 'Generate All Subsequences of a String', '"abc"', '["", "c", "b", "bc", "a", "ac", "ab", "abc"]  (any order is fine)', L4),
    q(26, 'Generate All Subsets of an Array', '[1, 2, 3]', '[[], [3], [2], [2,3], [1], [1,3], [1,2], [1,2,3]]  (any order is fine)', L4),
    q(27, 'Generate All Permutations of a String', '"abc"', '["abc", "acb", "bac", "bca", "cab", "cba"]', L4),
    q(28, 'Solve the Tower of Hanoi', 'n = 2', 'Move disk 1 from A to B\nMove disk 2 from A to C\nMove disk 1 from B to C', L4),
    q(29, 'Find All Combinations That Sum to a Target (numbers can be reused)', 'numbers = [2, 3, 6, 7], target = 7', '[[2, 2, 3], [7]]', L4),
    q(30, 'Solve the N-Queens Problem', 'n = 4', '2 valid solutions', L4),
  ],
}
