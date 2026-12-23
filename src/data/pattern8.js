// Pattern 8 — Stack
const q = (id, title, input, expected, note = '') => ({ id, title, input, expected, note })
const L1 = 'Level 1 · Basic', L2 = 'Level 2 · Intermediate', L3 = 'Level 3 · Monotonic Stack', L4 = 'Level 4 · Advanced'

export const pattern8 = {
  id: 'p8',
  name: 'Stack',
  blurb: 'Last in, first out. Use it for matching pairs, undoing the most recent thing, expressions, and monotonic "next greater / smaller" problems.',
  problems: [
    q(1, 'Push Elements Into a Stack', 'operations = ["push 10", "push 20", "push 30"]', '[10, 20, 30]  (bottom to top)', L1),
    q(2, 'Pop an Element From a Stack', 'stack = [10, 20, 30]', 'popped = 30, remaining stack = [10, 20]', L1),
    q(3, 'Peek the Top Element', 'stack = [5, 10, 15, 20]', '20', L1),
    q(4, 'Check Whether a Stack Is Empty', 'stack = []', 'true', L1),
    q(5, 'Reverse an Array Using a Stack', '[1, 2, 3, 4, 5]', '[5, 4, 3, 2, 1]', L1),
    q(6, 'Reverse a String Using a Stack', '"hello"', '"olleh"', L1),
    q(7, 'Check Balanced Parentheses', '"({[]})"', 'true', L1),
    q(8, 'Check Unbalanced Parentheses', '"({[})"', 'false', L1),

    q(9, 'Valid Parentheses', '"()[]{}"', 'true', L2),
    q(10, 'Remove Adjacent Duplicate Characters', '"abbaca"', '"ca"', L2),
    q(11, 'Remove Adjacent Duplicate Numbers', '[1, 2, 2, 3, 3, 4]', '[1, 4]', L2),
    q(12, 'Evaluate a Postfix Expression', '["2", "3", "*", "5", "+"]', '11', L2),
    q(13, 'Evaluate a Prefix Expression', '["+", "9", "*", "2", "3"]', '15', L2),
    q(14, 'Convert Infix Expression to Postfix', '"A+B*C"', '"ABC*+"', L2),
    q(15, 'Implement a Min Stack', 'Operations: push(5), push(2), push(8), getMin()', '2', L2),
    q(16, 'Implement a Stack Using Queues', 'Operations: push(10), push(20), pop()', 'popped = 20, remaining stack = [10]', L2),

    q(17, 'Find the Next Greater Element', '[4, 5, 2, 10, 8]', '[5, 10, 10, -1, -1]', L3),
    q(18, 'Find the Next Smaller Element', '[4, 8, 5, 2, 25]', '[2, 5, 2, -1, -1]', L3),
    q(19, 'Find the Previous Greater Element', '[4, 5, 2, 10, 8]', '[-1, -1, 5, -1, 10]', L3),
    q(20, 'Find the Previous Smaller Element', '[4, 5, 2, 10, 8]', '[-1, 4, -1, 2, 2]', L3),
    q(21, 'Daily Temperatures (days until a warmer temperature)', '[73, 74, 75, 71, 69, 72, 76, 73]', '[1, 1, 4, 2, 1, 1, 0, 0]', L3),
    q(22, 'Stock Span Problem', '[100, 80, 60, 70, 60, 75, 85]', '[1, 1, 1, 2, 1, 4, 6]', L3),
    q(23, 'Find the Largest Rectangle in a Histogram', '[2, 1, 5, 6, 2, 3]', '10', L3),
    q(24, 'Find the Maximum Rectangle of 1s in a Binary Matrix', 'matrix = [[1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0]]', '6', L3),

    q(25, 'Trapping Rain Water', '[4, 2, 0, 3, 2, 5]', '9', L4),
    q(26, 'Asteroid Collision', '[5, 10, -5]', '[5, 10]', L4),
    q(27, 'Simplify a Unix File Path', '"/home//user/../documents/"', '"/home/documents"', L4),
    q(28, 'Decode an Encoded String', '"3[a2[c]]"', '"accaccacc"', L4),
    q(29, 'Remove K Digits to Get the Smallest Number', 'number = "1432219", k = 3', '"1219"', L4),
    q(30, 'Online Stock Span', 'Operations: next(100), next(80), next(60), next(70), next(60), next(75), next(85)', '[1, 1, 1, 2, 1, 4, 6]', L4),
  ],
}
