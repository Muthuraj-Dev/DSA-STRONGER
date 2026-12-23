// Pattern 5 — Prefix Sum
const q = (id, title, input, expected, note = '') => ({ id, title, input, expected, note })
const L1 = 'Level 1 · Basic', L2 = 'Level 2 · Intermediate', L3 = 'Level 3 · Prefix Sum + HashMap', L4 = 'Level 4 · Advanced'

export const pattern5 = {
  id: 'p5',
  name: 'Prefix Sum',
  blurb: 'Precompute running totals so any range sum is prefix[right] - prefix[left - 1]; store earlier prefix sums in a map to solve subarray problems.',
  problems: [
    q(1, 'Build a Prefix Sum Array', '[2, 4, 6, 8, 10]', '[2, 6, 12, 20, 30]', L1),
    q(2, 'Prefix Sum of a Single Element', '[5]', '[5]', L1),
    q(3, 'Prefix Sum with Negative Numbers', '[3, -2, 5, -1, 4]', '[3, 1, 6, 5, 9]', L1),
    q(4, 'Find Range Sum Using Prefix Sum', 'numbers = [2, 4, 6, 8, 10], left = 1, right = 3', '18', L1),
    q(5, 'Find Multiple Range Sums', 'numbers = [1, 2, 3, 4, 5], queries = [[0, 2], [1, 3], [2, 4]]', '[6, 9, 12]', L1),
    q(6, 'Find the Sum of Elements Before Each Index', '[2, 4, 6, 8]', '[0, 2, 6, 12]', L1),
    q(7, 'Find the Sum of Elements After Each Index', '[2, 4, 6, 8]', '[18, 14, 8, 0]', L1),
    q(8, 'Find the Equilibrium Index', '[1, 7, 3, 6, 5, 6]', '3  (an index where the left sum equals the right sum)', L1),

    q(9, 'Find Pivot Index', '[1, 2, 3, 4, 6]', '3', L2),
    q(10, 'Find the Index Where Left Sum Equals Right Sum', '[2, 1, -1, 2, 1]', '1', L2),
    q(11, 'Find the Maximum Prefix Sum', '[-2, 3, -1, 5, -4]', '5', L2),
    q(12, 'Find the Minimum Prefix Sum', '[3, -5, 2, -1, 4]', '-2', L2),
    q(13, 'Find the Sum of All Prefixes', '[1, 2, 3, 4]', '[1, 3, 6, 10]', L2),
    q(14, 'Find the Sum of All Suffixes', '[1, 2, 3, 4]', '[10, 9, 7, 4]', L2),
    q(15, 'Find the Range Sum After Multiple Updates', 'numbers = [1, 2, 3, 4, 5], updates = [[1, 3, 2]]  (add 2 to every element from index 1 to 3)', '[1, 4, 5, 6, 5]', L2),

    q(16, 'Find a Subarray With Sum K', 'numbers = [1, 2, 3, 7, 5], target = 12', '[2, 3, 7]', L3),
    q(17, 'Count Subarrays With Sum K', 'numbers = [1, 1, 1], target = 2', '2', L3),
    q(18, 'Find the Longest Subarray With Sum K', 'numbers = [1, 2, 3, 0, 3, 2, 1], target = 6', '4', L3),
    q(19, 'Find the Shortest Subarray With Sum K (Positive Numbers)', 'numbers = [1, 2, 3, 4, 5], target = 9', '2  ([4, 5])', L3),
    q(20, 'Count Subarrays With Sum Zero', '[1, -1, 2, -2, 3]', '3', L3),
    q(21, 'Find the Longest Subarray With Sum Zero', '[1, 2, -3, 3, -1, -2, 4]', '6', L3),
    q(22, 'Find Whether a Subarray With Sum K Exists', 'numbers = [4, 2, -3, 1, 6], target = 0', 'true', L3),

    q(23, 'Count Subarrays With Equal Number of 0s and 1s', '[0, 1, 0, 1, 1, 0]', '7', L4),
    q(24, 'Find the Longest Subarray With Equal Number of 0s and 1s', '[0, 1, 0, 1, 1, 0]', '6', L4),
    q(25, 'Count Subarrays Divisible by K', 'numbers = [4, 5, 0, -2, -3, 1], k = 5', '7', L4),
    q(26, 'Find the Longest Subarray With Sum Divisible by K', 'numbers = [2, 7, 6, 1, 4, 5], k = 3', '4', L4),
    q(27, 'Find the Maximum Length Subarray With Equal 0s and 1s', '[0, 0, 1, 0, 1, 1, 0]', '6', L4),
    q(28, 'Find the Number of Subarrays With Equal 0s and 1s and 2s', '[0, 1, 2, 0, 1, 2]', '5', L4),
    q(29, 'Find the Maximum Sum of a Subarray With Length at Most K', 'numbers = [2, -1, 3, -2, 4, -5], k = 3', '5  (Subarray: [3, -2, 4])', L4),
    q(30, 'Find the Number of Submatrices With Target Sum', 'matrix = [[0, 1, 0], [1, 1, 1], [0, 1, 0]], target = 2', '4', L4),
  ],
}
