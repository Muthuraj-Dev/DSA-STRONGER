// Pattern 4 — Sliding Window
const q = (id, title, input, expected, note = '') => ({ id, title, input, expected, note })
const L1 = 'Level 1 · Fixed Size', L2 = 'Level 2 · Variable Size', L3 = 'Level 3 · Strings', L4 = 'Level 4 · Advanced'

export const pattern4 = {
  id: 'p4',
  name: 'Sliding Window',
  blurb: 'A window [left..right] over a sequence: expand right, shrink left, and update what the window holds instead of recomputing.',
  problems: [
    q(1, 'Find the Maximum Sum of a Subarray of Size K', 'Numbers: [2, 1, 5, 1, 3, 2], K: 3', '9  (Subarray: [5, 1, 3])', L1),
    q(2, 'Find the Minimum Sum of a Subarray of Size K', 'Numbers: [4, 2, 1, 7, 8, 1, 2, 8, 1, 0], K: 2', '1  (Subarray: [1, 0])', L1),
    q(3, 'Find the Maximum Average of a Subarray of Size K', 'Numbers: [1, 12, -5, -6, 50, 3], K: 4', '12.75', L1),
    q(4, 'Count Subarrays of Size K Whose Sum Equals a Target', 'Numbers: [1, 2, 1, 3, 2], K: 3, Target: 6', '2', L1),
    q(5, 'Find the First Negative Number in Every Window of Size K', 'Numbers: [12, -1, -7, 8, -15, 30, 16, 28], K: 3', '[-1, -1, -7, -15, -15, null]', L1),
    q(6, 'Find the Maximum Element in Every Window of Size K', 'Numbers: [1, 3, -1, -3, 5, 3, 6, 7], K: 3', '[3, 3, 5, 5, 6, 7]', L1),
    q(7, 'Count Distinct Elements in Every Window of Size K', 'Numbers: [1, 2, 1, 3, 4, 2, 3], K: 3', '[2, 3, 3, 3, 3]', L1),
    q(8, 'Find the Maximum Number of Vowels in a Substring of Size K', 'String: "abciiidef", K: 3', '3', L1),

    q(9, 'Find the Minimum Length of a Subarray With Sum Greater Than or Equal to a Target', 'Numbers: [2, 3, 1, 2, 4, 3], Target: 7', '2  (Subarray: [4, 3])', L2),
    q(10, 'Find the Longest Subarray With Sum Less Than or Equal to K', 'Numbers: [1, 2, 1, 0, 1, 1, 0], K: 5', '6  (Subarray: [2, 1, 0, 1, 1, 0])', L2),
    q(11, 'Find the Longest Subarray With Sum Equal to K (Positive Numbers Only)', 'Numbers: [2, 3, 1, 2, 4, 3], K: 7', '3  (Subarray: [1, 2, 4])', L2),
    q(12, 'Count Subarrays With Product Less Than K', 'Numbers: [10, 5, 2, 6], K: 100', '8', L2),
    q(13, 'Find the Length of the Longest Substring Without Repeating Characters', '"abcabcbb"', '3  (Substring: "abc")', L2),
    q(14, 'Find the Longest Substring With At Most K Distinct Characters', 'String: "eceba", K: 2', '3  (Substring: "ece")', L2),
    q(15, 'Count Substrings With Exactly K Distinct Characters', 'String: "aab", K: 2', '2  (Substrings: "aab", "ab")', L2),
    q(16, 'Find the Maximum Consecutive Ones After Flipping at Most K Zeros', 'Numbers: [1, 1, 0, 0, 1, 1, 1, 0, 1], K: 2', '7  (Window: [1, 1, 0, 0, 1, 1, 1])', L2),
    q(17, 'Fruit Into Baskets (Longest Subarray With At Most Two Distinct Elements)', '[1, 2, 1, 2, 3]', '4', L2),
    q(18, 'Find the Longest Subarray With At Most Two Distinct Elements', '[1, 2, 1, 3, 3, 2, 2]', '4  (Subarray: [3, 3, 2, 2])', L2),

    q(19, 'Check Whether a String Contains a Permutation of Another String', 'String: "eidbaooo", Pattern: "ab"', 'true', L3),
    q(20, 'Find All Anagrams of a Pattern in a String', 'String: "cbaebabacd", Pattern: "abc"', 'Indices: [0, 6]', L3),
    q(21, 'Find the Minimum Window Substring Containing All Characters of Another String', 'String: "ADOBECODEBANC", Pattern: "ABC"', '"BANC"', L3),
    q(22, 'Longest Repeating Character Replacement', 'String: "AABABBA", K: 1', '4', L3),
    q(23, 'Find the Longest Substring With At Most Two Distinct Characters', '"ccaabbb"', '5  (Substring: "aabbb")', L3),
    q(24, 'Count Substrings Containing All Three Characters a, b and c', '"abcabc"', '10', L3),

    q(25, 'Maximum Points You Can Obtain From Cards', 'Cards: [1, 2, 3, 4, 5, 6, 1], K: 3', '12', L4),
    q(26, 'Minimum Swaps to Group All 1s Together', '[1, 0, 1, 0, 1]', '1', L4),
    q(27, 'Minimum Swaps to Group All Elements Less Than or Equal to K Together', 'Numbers: [2, 1, 5, 6, 3], K: 3', '1', L4),
    q(28, 'Count Subarrays With Exactly K Odd Numbers', 'Numbers: [1, 1, 2, 1, 1], K: 3', '2', L4),
    q(29, 'Count Subarrays With Sum Less Than or Equal to K (Positive Numbers Only)', 'Numbers: [1, 2, 3], K: 3', '4', L4),
    q(30, 'Find the Shortest Subarray With Sum Greater Than or Equal to K (Negative Numbers Allowed)', 'Numbers: [2, -1, 2], K: 3', '3', L4),
  ],
}
