// Pattern 9 — Queue & Deque
const q = (id, title, input, expected, note = '') => ({ id, title, input, expected, note })
const L1 = 'Level 1 · Basic Queue', L2 = 'Level 2 · Intermediate Queue', L3 = 'Level 3 · Deque & Sliding Window', L4 = 'Level 4 · Advanced'

export const pattern9 = {
  id: 'p9',
  name: 'Queue & Deque',
  blurb: 'First in, first out. A deque adds/removes at both ends, which keeps a window\'s max, min or first-negative ready in O(1).',
  problems: [
    q(1, 'Enqueue Elements Into a Queue', 'operations = ["enqueue 10", "enqueue 20", "enqueue 30"]', '[10, 20, 30]  (front to rear)', L1),
    q(2, 'Dequeue an Element', 'queue = [10, 20, 30]', 'removed = 10, remaining queue = [20, 30]', L1),
    q(3, 'Find the Front Element', 'queue = [5, 10, 15, 20]', '5', L1),
    q(4, 'Find the Rear Element', 'queue = [5, 10, 15, 20]', '20', L1),
    q(5, 'Check Whether a Queue Is Empty', 'queue = []', 'true', L1),
    q(6, 'Reverse a Queue', '[1, 2, 3, 4, 5]', '[5, 4, 3, 2, 1]', L1),
    q(7, 'Generate Binary Numbers From 1 to N', 'n = 5', '["1", "10", "11", "100", "101"]', L1),
    q(8, 'Implement a Queue Using Two Stacks', 'Operations: enqueue(10), enqueue(20), enqueue(30), dequeue()', 'removed = 10, remaining queue = [20, 30]', L1),

    q(9, 'Implement a Stack Using a Queue', 'Operations: push(10), push(20), push(30), pop()', 'popped = 30, remaining stack = [10, 20]', L2),
    q(10, 'Generate the First N Numbers Using Digits 5 and 6', 'n = 6', '["5", "6", "55", "56", "65", "66"]', L2),
    q(11, 'Find the First Non-Repeating Character in a Stream (# = none exists)', '"aabc"', '["a", "#", "b", "b"]', L2),
    q(12, 'Reverse the First K Elements of a Queue', 'queue = [1, 2, 3, 4, 5], k = 3', '[3, 2, 1, 4, 5]', L2),
    q(13, 'Interleave the First Half and Second Half of a Queue', '[1, 2, 3, 4, 5, 6]', '[1, 4, 2, 5, 3, 6]', L2),
    q(14, 'Find the Maximum Element in a Queue', '[10, 25, 5, 40, 15]', '40', L2),
    q(15, 'Find the Minimum Element in a Queue', '[10, 25, 5, 40, 15]', '5', L2),

    q(16, 'Implement a Deque', 'Operations: addFront(10), addRear(20), addFront(5), removeRear()', 'removed = 20, remaining deque = [5, 10]', L3),
    q(17, 'Reverse a Deque', '[1, 2, 3, 4, 5]', '[5, 4, 3, 2, 1]', L3),
    q(18, 'Find Maximum in Every Window of Size K', 'numbers = [1, 3, -1, -3, 5, 3, 6, 7], k = 3', '[3, 3, 5, 5, 6, 7]', L3),
    q(19, 'Find Minimum in Every Window of Size K', 'numbers = [1, 3, -1, -3, 5, 3, 6, 7], k = 3', '[-1, -3, -3, -3, 3, 3]', L3),
    q(20, 'Find the First Negative Number in Every Window', 'numbers = [12, -1, -7, 8, -15, 30, 16, 28], k = 3', '[-1, -1, -7, -15, -15, null]', L3),
    q(21, 'Find the Maximum of Minimums for Every Window Size', '[10, 20, 30, 50, 10, 70, 30]', '[70, 30, 20, 10, 10, 10, 10]', L3),
    q(22, 'Find the Longest Subarray With Absolute Difference at Most Limit', 'numbers = [8, 2, 4, 7], limit = 4', '2', L3),

    q(23, 'Find the Shortest Subarray With Sum at Least K', 'numbers = [2, -1, 2], k = 3', '3', L4),
    q(24, 'Find the Number of Recent Requests Within 3000 Milliseconds', 'requests = [1, 100, 3001, 3002]', '[1, 2, 3, 3]', L4),
    q(25, 'Design a Circular Queue', 'Operations: enQueue(10), enQueue(20), enQueue(30), deQueue(), Front()', 'front = 20, queue = [20, 30]', L4),
    q(26, 'Design a Circular Deque', 'Operations: insertLast(10), insertFront(20), insertLast(30), deleteFront()', 'deque = [10, 30]', L4),
    q(27, 'Find the Number of Students Unable to Eat Lunch', 'students = [1, 1, 0, 0], sandwiches = [0, 1, 0, 1]', '0', L4),
    q(28, 'Reveal Cards in Increasing Order', '[17, 13, 11, 2, 3, 5, 7]', '[2, 13, 3, 11, 5, 17, 7]', L4),
    q(29, 'Find the First Negative Number in Every Window Using a Deque', 'numbers = [5, -3, 2, -1, 7, -5, 4], k = 3', '[-3, -3, -1, -1, -5]', L4),
    q(30, 'Jump Game VI (jump from one of the previous K positions; maximize the score reaching the last index)', 'numbers = [1, -1, -2, 4, -7, 3], k = 2', '7', L4),
  ],
}
