// Pattern 1 — Iteration & Tracking
export const pattern1 = {
  "id": "p1",
  "name": "Iteration & Tracking",
  "blurb": "Single pass over data while tracking a running value: sum, count, max, min, index, previous element.",
  "problems": [
    {
      "id": 1,
      "title": "Find the Sum of All Elements",
      "input": "[2, 4, 6, 8, 10]",
      "expected": "30",
      "note": ""
    },
    {
      "id": 2,
      "title": "Find the Average of Array Elements",
      "input": "[10, 20, 30, 40, 50]",
      "expected": "30",
      "note": ""
    },
    {
      "id": 3,
      "title": "Count Even and Odd Numbers",
      "input": "[1, 2, 3, 4, 5, 6, 7, 8]",
      "expected": "Even: 4, Odd: 4",
      "note": ""
    },
    {
      "id": 4,
      "title": "Find the Largest and Smallest Element",
      "input": "[12, 5, 27, 8, 3, 19]",
      "expected": "Largest: 27, Smallest: 3",
      "note": ""
    },
    {
      "id": 5,
      "title": "Count Positive, Negative and Zero Elements",
      "input": "[10, -5, 0, 20, -8, 0, 7, -2]",
      "expected": "Positive: 3, Negative: 3, Zero: 2",
      "note": ""
    },
    {
      "id": 6,
      "title": "Find the Second Largest Element",
      "input": "[12, 35, 1, 10, 34, 1]",
      "expected": "34",
      "note": "Track two values in one pass. Watch out for duplicates of the max."
    },
    {
      "id": 7,
      "title": "Count Numbers Greater Than a Given Value",
      "input": "Numbers: [10, 25, 30, 15, 40, 5], Target: 20",
      "expected": "3",
      "note": ""
    },
    {
      "id": 8,
      "title": "Calculate the Sum of Digits of a Number",
      "input": "5832",
      "expected": "18",
      "note": "Use % 10 and Math.floor(/ 10) — no string conversion."
    },
    {
      "id": 9,
      "title": "Find the First Occurrence of an Element",
      "input": "Numbers: [4, 2, 7, 2, 9, 2], Target: 2",
      "expected": "Index: 1",
      "note": "Return the string \"Index: i\"."
    },
    {
      "id": 10,
      "title": "Find the Last Occurrence of an Element",
      "input": "Numbers: [4, 2, 7, 2, 9, 2], Target: 2",
      "expected": "Index: 5",
      "note": "Return the string \"Index: i\"."
    },
    {
      "id": 11,
      "title": "Find the Index of the Largest Element",
      "input": "[10, 25, 8, 40, 15, 30]",
      "expected": "Index: 3",
      "note": "Return the string \"Index: i\"."
    },
    {
      "id": 12,
      "title": "Find the Index of the Smallest Element",
      "input": "[10, 25, 8, 40, 15, 3]",
      "expected": "Index: 5",
      "note": "Return the string \"Index: i\"."
    },
    {
      "id": 13,
      "title": "Check Whether an Array Is Sorted",
      "input": "[2, 4, 6, 8, 10, 12]",
      "expected": "true",
      "note": ""
    },
    {
      "id": 14,
      "title": "Count How Many Times a Given Element Appears",
      "input": "Numbers: [1, 2, 3, 2, 4, 2, 5], Target: 2",
      "expected": "3",
      "note": ""
    },
    {
      "id": 15,
      "title": "Find the Difference Between Maximum and Minimum Elements",
      "input": "[15, 3, 27, 9, 12, 5]",
      "expected": "24",
      "note": ""
    },
    {
      "id": 16,
      "title": "Find the First and Last Character of a String",
      "input": "\"Flutter\"",
      "expected": "First: F, Last: r",
      "note": ""
    },
    {
      "id": 17,
      "title": "Reverse an Array In-Place",
      "input": "[1, 2, 3, 4, 5]",
      "expected": "[5, 4, 3, 2, 1]",
      "note": "Swap from both ends — no extra array."
    },
    {
      "id": 18,
      "title": "Reverse a String",
      "input": "\"hello\"",
      "expected": "\"olleh\"",
      "note": ""
    },
    {
      "id": 19,
      "title": "Move All Zeros to the End",
      "input": "[0, 1, 0, 3, 12, 0, 5]",
      "expected": "[1, 3, 12, 5, 0, 0, 0]",
      "note": "In-place, keep relative order of non-zeros. Return the array."
    },
    {
      "id": 20,
      "title": "Move All Negative Numbers to the Beginning",
      "input": "[3, -1, 4, -5, 2, -8, 6]",
      "expected": "[-1, -5, -8, 3, 4, 2, 6]",
      "note": "Keep relative order (stable). Return the array. Can you do it without extra space?"
    },
    {
      "id": 21,
      "title": "Remove a Given Element In-Place",
      "input": "Numbers: [3, 2, 2, 3, 4, 2], Target: 2",
      "expected": "New Length: 3, Remaining Elements: [3, 3, 4]",
      "note": ""
    },
    {
      "id": 22,
      "title": "Find the Second Smallest Element",
      "input": "[12, 5, 27, 3, 19, 8]",
      "expected": "5",
      "note": ""
    },
    {
      "id": 23,
      "title": "Check Whether an Array Is a Palindrome",
      "input": "[1, 2, 3, 2, 1]",
      "expected": "true",
      "note": ""
    },
    {
      "id": 24,
      "title": "Check Whether a String Is a Palindrome",
      "input": "\"madam\"",
      "expected": "true",
      "note": ""
    },
    {
      "id": 25,
      "title": "Find the Longest Word in a String",
      "input": "\"I love Flutter development\"",
      "expected": "\"development\"",
      "note": ""
    },
    {
      "id": 26,
      "title": "Count Words in a String",
      "input": "\"I love learning Dart programming\"",
      "expected": "5",
      "note": ""
    },
    {
      "id": 27,
      "title": "Find the Maximum Consecutive Repeating Elements",
      "input": "[1, 1, 2, 2, 2, 3, 3, 1]",
      "expected": "2 appears 3 consecutive times",
      "note": ""
    },
    {
      "id": 28,
      "title": "Find the Longest Consecutive Increasing Sequence",
      "input": "[1, 2, 3, 2, 4, 5, 6, 7, 1]",
      "expected": "Length: 4, Sequence: [4, 5, 6, 7]",
      "note": "\"Consecutive\" = each element is exactly previous + 1 (that is why 2,4,5,6,7 does not count)."
    },
    {
      "id": 29,
      "title": "Find the Maximum Difference Between Two Elements",
      "input": "[7, 1, 5, 3, 6, 4]",
      "expected": "5  (6 - 1)",
      "note": "The larger element must come AFTER the smaller one. Track the minimum so far."
    },
    {
      "id": 30,
      "title": "Find the Maximum Sum of a Contiguous Subarray (Brute Force)",
      "input": "[-2, 1, -3, 4, -1, 2, 1, -5, 4]",
      "expected": "6  (Subarray: [4, -1, 2, 1])",
      "note": "Try every start and end — O(n²). Kadane's algorithm comes later."
    }
  ]
}

import { pattern2 } from './pattern2.js'
import { pattern3 } from './pattern3.js'
import { pattern4 } from './pattern4.js'
import { pattern5 } from './pattern5.js'
import { pattern6 } from './pattern6.js'
import { pattern7 } from './pattern7.js'
import { pattern8 } from './pattern8.js'
import { pattern9 } from './pattern9.js'
import { pattern10 } from './pattern10.js'

export const patterns = [pattern1, pattern2, pattern3, pattern4, pattern5, pattern6, pattern7, pattern8, pattern9, pattern10]
