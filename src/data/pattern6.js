// Pattern 6 — Sorting
const q = (id, title, input, expected, note = '') => ({ id, title, input, expected, note })
const L1 = 'Level 1 · Basic', L2 = 'Level 2 · Intermediate', L3 = 'Level 3 · Sorting + Other Logic', L4 = 'Level 4 · Advanced'

export const pattern6 = {
  id: 'p6',
  name: 'Sorting',
  blurb: 'Put the data in order first, then the answer becomes neighbours, ends or ranges. Also custom comparators, intervals and greedy ordering.',
  problems: [
    q(1, 'Sort an Array in Ascending Order', '[5, 2, 8, 1, 3]', '[1, 2, 3, 5, 8]', L1),
    q(2, 'Sort an Array in Descending Order', '[4, 1, 7, 3, 9]', '[9, 7, 4, 3, 1]', L1),
    q(3, 'Sort Even Numbers Before Odd Numbers', '[3, 8, 5, 2, 7, 4]', '[8, 2, 4, 3, 5, 7]  (any arrangement with all evens before odds is valid)', L1),
    q(4, 'Sort Positive Numbers Before Negative Numbers', '[-3, 5, -1, 8, -7, 2]', '[5, 8, 2, -3, -1, -7]', L1),
    q(5, 'Sort an Array of 0s and 1s', '[1, 0, 1, 1, 0, 0, 1]', '[0, 0, 0, 1, 1, 1, 1]', L1),
    q(6, 'Sort an Array of 0s, 1s and 2s', '[2, 0, 2, 1, 1, 0]', '[0, 0, 1, 1, 2, 2]', L1),
    q(7, 'Find the Kth Smallest Element', 'numbers = [7, 10, 4, 3, 20, 15], k = 3', '7', L1),
    q(8, 'Find the Kth Largest Element', 'numbers = [3, 2, 1, 5, 6, 4], k = 2', '5', L1),

    q(9, 'Find the Second Largest Element', '[12, 35, 1, 10, 34, 1]', '34', L2),
    q(10, 'Find the K Smallest Elements', 'numbers = [7, 10, 4, 3, 20, 15], k = 3', '[3, 4, 7]', L2),
    q(11, 'Find the K Largest Elements', 'numbers = [7, 10, 4, 3, 20, 15], k = 3', '[10, 15, 20]', L2),
    q(12, 'Remove Duplicates After Sorting', '[4, 2, 2, 1, 3, 1, 5]', '[1, 2, 3, 4, 5]', L2),
    q(13, 'Find the Minimum Difference Between Two Elements', '[8, 1, 5, 12, 3]', '2  (between 1 and 3)', L2),
    q(14, 'Find the Maximum Difference Between Two Elements', '[2, 3, 10, 6, 4, 8, 1]', '9  (10 - 1)', L2),
    q(15, 'Merge Two Unsorted Arrays into One Sorted Array', 'a = [5, 1, 3], b = [6, 2, 4]', '[1, 2, 3, 4, 5, 6]', L2),

    q(16, 'Check Whether Two Arrays Are Equal', 'a = [1, 2, 3, 4], b = [4, 3, 2, 1]', 'true', L3),
    q(17, 'Find the Missing Number After Sorting', '[3, 0, 1]', '2', L3),
    q(18, 'Find the Duplicate Number', '[1, 3, 4, 2, 2]', '2', L3),
    q(19, 'Find All Pairs With a Given Sum', 'numbers = [1, 5, 7, -1, 5], target = 6', '[(-1, 7), (1, 5)]', L3),
    q(20, 'Find All Pairs With a Given Difference', 'numbers = [1, 5, 3, 4, 2], difference = 2', '[(1, 3), (2, 4), (3, 5)]', L3),
    q(21, 'Find the Three Numbers With the Smallest Sum', '[8, 1, 4, 2, 9, 3]', '[1, 2, 3]', L3),
    q(22, 'Find the Median of Two Sorted Arrays', 'a = [1, 3], b = [2]', '2.0', L3),
    q(23, 'Find the Closest Pair to a Target', 'numbers = [1, 2, 4, 6, 8], target = 11', '(2, 8)  (sum = 10)', L3),

    q(24, 'Sort Characters by Frequency', '"tree"', '"eert"  (one valid ordering)', L4),
    q(25, 'Sort an Array by Frequency', '[4, 5, 6, 5, 4, 3]', '[4, 4, 5, 5, 3, 6]', L4),
    q(26, 'Sort Strings by Length', '["apple", "kiwi", "banana", "fig"]', '["fig", "kiwi", "apple", "banana"]', L4),
    q(27, 'Merge Overlapping Intervals', '[[1, 3], [2, 6], [8, 10], [15, 18]]', '[[1, 6], [8, 10], [15, 18]]', L4),
    q(28, 'Insert an Interval', 'intervals = [[1, 3], [6, 9]], newInterval = [2, 5]', '[[1, 5], [6, 9]]', L4),
    q(29, 'Minimum Number of Platforms Required', 'arrival = [900, 940, 950, 1100, 1500, 1800], departure = [910, 1200, 1120, 1130, 1900, 2000]', '3', L4),
    q(30, 'Largest Number From an Array', '[3, 30, 34, 5, 9]', '"9534330"', L4),
  ],
}
