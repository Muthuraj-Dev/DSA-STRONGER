// Pattern 7 — Binary Search
const q = (id, title, input, expected, note = '') => ({ id, title, input, expected, note })
const L1 = 'Level 1 · Basic', L2 = 'Level 2 · Intermediate', L3 = 'Level 3 · Special Arrays', L4 = 'Level 4 · Binary Search on Answer'

export const pattern7 = {
  id: 'p7',
  name: 'Binary Search',
  blurb: 'Halve the search space each step by moving left / right around mid; also search on the answer itself, not just on an array.',
  problems: [
    q(1, 'Find a Target Element', 'numbers = [1, 3, 5, 7, 9, 11], target = 7', '3  (index)', L1),
    q(2, 'Find an Element That Does Not Exist', 'numbers = [2, 4, 6, 8, 10], target = 5', '-1', L1),
    q(3, 'Find the First Element', 'numbers = [2, 4, 6, 8, 10], target = 2', '0', L1),
    q(4, 'Find the Last Element', 'numbers = [2, 4, 6, 8, 10], target = 10', '4', L1),
    q(5, 'Count the Number of Occurrences of a Target', 'numbers = [1, 2, 2, 2, 2, 3, 4], target = 2', '4', L1),
    q(6, 'Find the First Occurrence of a Target', 'numbers = [1, 2, 2, 2, 3, 4], target = 2', '1', L1),
    q(7, 'Find the Last Occurrence of a Target', 'numbers = [1, 2, 2, 2, 3, 4], target = 2', '3', L1),
    q(8, 'Find the Insertion Position', 'numbers = [1, 3, 5, 6], target = 2', '1', L1),

    q(9, 'Find the Floor of a Target (greatest element ≤ target)', 'numbers = [1, 3, 5, 7, 9], target = 6', '5', L2),
    q(10, 'Find the Ceiling of a Target (smallest element ≥ target)', 'numbers = [1, 3, 5, 7, 9], target = 6', '7', L2),
    q(11, 'Find the Smallest Element in a Sorted Array', '[4, 6, 8, 10, 12, 14]', '4', L2),
    q(12, 'Find the Largest Element in a Sorted Array', '[4, 6, 8, 10, 12, 14]', '14', L2),
    q(13, 'Find the Peak Element (greater than its neighbours)', '[1, 3, 5, 4, 2]', '2  (index)', L2),
    q(14, 'Find the Single Element in a Sorted Array (every other element appears twice)', '[1, 1, 2, 3, 3, 4, 4, 8, 8]', '2', L2),
    q(15, 'Find the Square Root of a Number (integer, floor value)', 'x = 27', '5', L2),

    q(16, 'Search in a Rotated Sorted Array', 'numbers = [4, 5, 6, 7, 0, 1, 2], target = 0', '4  (index)', L3),
    q(17, 'Find the Minimum in a Rotated Sorted Array', '[3, 4, 5, 1, 2]', '1', L3),
    q(18, 'Find the Rotation Count', '[15, 18, 2, 3, 6, 12]', '2', L3),
    q(19, 'Search in a Nearly Sorted Array (an element may be 1 position away from its correct index)', 'numbers = [10, 3, 40, 20, 50, 80, 70], target = 40', '2  (index)', L3),
    q(20, 'Find a Target in an Infinite Sorted Array (practise with an unknown-size search range)', 'numbers = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], target = 14', '6  (index)', L3),
    q(21, 'Find a Target in a 2D Sorted Matrix (each row starts after the previous row ends)', 'matrix = [[1, 3, 5], [7, 9, 11], [13, 15, 17]], target = 9', 'true', L3),
    q(22, 'Find the Row With the Maximum Number of 1s (each row: sorted 0s then 1s)', 'matrix = [[0, 0, 1, 1], [0, 1, 1, 1], [0, 0, 0, 1]]', '1  (row index)', L3),

    q(23, 'Find the Minimum Eating Speed', 'piles = [3, 6, 7, 11], hours = 8', '4', L4),
    q(24, 'Find the Minimum Days to Make Bouquets', 'bloomDay = [1, 10, 3, 10, 2], m = 3, k = 1', '3', L4),
    q(25, 'Allocate Books to Students (contiguous books, minimize the maximum pages per student)', 'pages = [12, 34, 67, 90], students = 2', '113', L4),
    q(26, 'Split Array to Minimize the Largest Sum (k non-empty contiguous subarrays)', 'numbers = [7, 2, 5, 10, 8], k = 2', '18', L4),
    q(27, 'Find the Minimum Capacity to Ship Packages Within D Days', 'weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days = 5', '15', L4),
    q(28, 'Find the Median of Two Sorted Arrays', 'a = [1, 3], b = [2, 4]', '2.5', L4),
    q(29, 'Find the Kth Smallest Element in a Sorted Matrix', 'matrix = [[1, 5, 9], [10, 11, 13], [12, 13, 15]], k = 8', '13', L4),
    q(30, 'Find the Smallest Divisor Given a Threshold', 'numbers = [1, 2, 5, 9], threshold = 6', '5', L4),
  ],
}
