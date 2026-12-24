// Pattern 2 — HashSet & HashMap (30 + 30 + 3 extra character problems from the earlier list)
const mk = (group, offset) => (no, title, input, expected, note = '') => ({ id: offset + no, no, group, title, input, expected, note })
const S = mk('HashSet', 0)
const M = mk('HashMap', 30)
const X = mk('More · Character problems', 60)

const HS1 = 'Level 1 · Basic Set Operations', HS2 = 'Level 2 · Set Searching and Comparison', HS3 = 'Level 3 · Set-Based Problem Solving', HS4 = 'Level 4 · Interview-Level', HS5 = 'Level 5 · Advanced'
const HM1 = 'Level 1 · Frequency Counting', HM2 = 'Level 2 · Frequency-Based Logic', HM3 = 'Level 3 · Frequency Comparison', HM4 = 'Level 4 · Index Tracking and Lookup', HM5 = 'Level 5 · Advanced'

export const pattern2 = {
  id: 'p2',
  name: 'HashSet & HashMap',
  blurb: 'HashSet: "have I seen this?" (membership, duplicates, unique). HashMap: "how many / where / what goes with this?" (frequency, index, grouping).',
  problems: [
    // ───────── HASHSET ─────────
    S(1, 'Find Whether an Array Contains a Duplicate', '[1, 2, 3, 4, 2]', 'true', HS1),
    S(2, 'Find the Number of Distinct Elements', '[4, 2, 4, 3, 2, 5, 6]', '5', HS1),
    S(3, 'Remove Duplicates From an Array', '[1, 2, 2, 3, 4, 4, 5]', '[1, 2, 3, 4, 5]', HS1),
    S(4, 'Find All Duplicate Elements', '[4, 2, 4, 3, 2, 5, 4]', '[4, 2]', HS1),
    S(5, 'Find the First Repeating Element', '[4, 2, 7, 2, 4, 9]', '2', HS1),
    S(6, 'Find the Missing Number', '[1, 2, 4, 5, 6], range 1–6', '3', HS1),

    S(7, 'Find the Intersection of Two Arrays', '[1, 2, 3, 4], [3, 4, 5, 6]', '[3, 4]', HS2),
    S(8, 'Find the Union of Two Arrays', '[1, 2, 3], [3, 4, 5]', '[1, 2, 3, 4, 5]', HS2),
    S(9, 'Find Elements Present in First Array Only', '[1, 2, 3, 4], [2, 4, 6]', '[1, 3]', HS2),
    S(10, 'Find Elements Present in Second Array Only', '[1, 2, 3], [3, 4, 5]', '[4, 5]', HS2),
    S(11, 'Find Symmetric Difference', '[1, 2, 3, 4], [3, 4, 5, 6]', '[1, 2, 5, 6]', HS2),
    S(12, 'Find Common Elements in Three Arrays', '[1, 2, 3, 4], [2, 3, 5], [0, 2, 3]', '[2, 3]', HS2),

    S(13, 'Check Whether Two Arrays Have the Same Unique Elements', '[1, 2, 3], [3, 2, 1]', 'true', HS3),
    S(14, 'Find All Missing Numbers in a Range', '[1, 3, 6, 7], range 1–8', '[2, 4, 5, 8]', HS3),
    S(15, 'Find the Longest Consecutive Sequence', '[100, 4, 200, 1, 3, 2]', '4  (sequence [1, 2, 3, 4])', HS3),
    S(16, 'Find the First Missing Positive Integer', '[3, 4, -1, 1]', '2', HS3),
    S(17, 'Find Unique Characters in a String', '"programming"', "['p', 'r', 'o', 'g', 'a', 'm', 'i', 'n']", HS3),
    S(18, 'Check Whether Two Strings Have the Same Unique Characters', '"listen", "silent"', 'true', HS3),

    S(19, 'Find All Pairs Whose Sum Equals a Target', '[1, 2, 3, 4, 5, 6], target 7', '[(1, 6), (2, 5), (3, 4)]', HS4),
    S(20, 'Find Pairs With a Given Difference', '[2, 4, 7, 9, 12], difference 5', '[(2, 7), (4, 9), (7, 12)]', HS4),
    S(21, 'Find Triplets Whose Sum Equals a Target', '[-1, 0, 1, 2, -1, -4], target 0', '[[-1, -1, 2], [-1, 0, 1]]', HS4),
    S(22, 'Check Duplicate Elements Within Distance K', '[1, 2, 3, 1, 4, 5], k = 3', 'true', HS4),
    S(23, 'Find Distinct Elements in Every Sliding Window', '[1, 2, 1, 3, 4, 2, 3], window 3', '[2, 3, 3, 3, 3]', HS4),
    S(24, 'Find the Longest Substring Without Repeating Characters', '"abcabcbb"', '3  (substring "abc")', HS4),

    S(25, 'Find the Element That Appears Once When Others Appear Twice', '[2, 3, 5, 4, 5, 3, 4]', '2', HS5),
    S(26, 'Find Duplicate Number in an Array', '[1, 3, 4, 2, 2]', '2', HS5),
    S(27, 'Find the Longest Consecutive Sequence With Negative Numbers', '[-2, -3, 0, 1, 2, -1]', '6  (sequence [-3, -2, -1, 0, 1, 2])', HS5),
    S(28, 'Find Common Elements Without Duplicates', '[1, 1, 2, 2, 3], [2, 2, 3, 4]', '[2, 3]', HS5),
    S(29, 'Find the Minimum Operations to Make Two Arrays Equal Using Unique Values', '[1, 2, 3], [2, 4, 5]', '4  (insert 4, 5; remove 1, 3)', HS5),
    S(30, 'Find the Maximum Number of Unique Elements in a Sliding Window', '[1, 2, 1, 3, 4, 2, 3], window 4', '4', HS5),

    // ───────── HASHMAP ─────────
    M(1, 'Find the Frequency of Each Element in an Array', '[4, 2, 4, 3, 2, 4, 5]', '{4: 3, 2: 2, 3: 1, 5: 1}', HM1),
    M(2, 'Find the Frequency of Each Character', '"banana"', '{b: 1, a: 3, n: 2}', HM1),
    M(3, 'Find the Frequency of Each Word', '"apple mango apple banana mango apple"', '{apple: 3, mango: 2, banana: 1}', HM1),
    M(4, 'Find the Most Frequent Element', '[4, 2, 4, 3, 2, 4, 5, 2, 2]', '2  (frequency 4)', HM1),
    M(5, 'Find the Least Frequent Element', '[4, 2, 4, 3, 2, 4, 5]', '3 or 5  (frequency 1)', HM1),
    M(6, 'Find All Elements Appearing More Than Once', '[1, 2, 2, 3, 3, 3, 4, 4]', '[2, 3, 4]', HM1),

    M(7, 'Find the First Non-Repeating Element', '[4, 2, 4, 3, 2, 5]', '3', HM2),
    M(8, 'Find the First Repeating Element', '[4, 2, 4, 3, 2, 5]', '4', HM2),
    M(9, 'Find All Non-Repeating Elements', '[1, 2, 2, 3, 4, 4, 5]', '[1, 3, 5]', HM2),
    M(10, 'Find Elements Appearing Exactly K Times', '[1, 2, 2, 3, 3, 3, 4, 4], k = 2', '[2, 4]', HM2),
    M(11, 'Find the Most Frequent Character', '"programming"', 'r or g  (frequency 2)', HM2),
    M(12, 'Find the Least Frequent Character', '"aabbcde"', 'c, d, or e  (frequency 1)', HM2),

    M(13, 'Check Whether Two Strings Are Anagrams', '"listen", "silent"', 'true', HM3),
    M(14, 'Check Whether Two Arrays Have the Same Frequency', '[1, 2, 2, 3], [2, 1, 3, 2]', 'true', HM3),
    M(15, 'Find Common Elements With Minimum Frequency', '[1, 1, 2, 2, 2, 3], [1, 2, 2, 4]', '[1, 2, 2]', HM3),
    M(16, 'Find Elements Having Different Frequencies in Two Arrays', '[1, 1, 2, 2, 3], [1, 2, 2, 2, 3]', '1: 2 vs 1, 2: 2 vs 3', HM3),
    M(17, 'Check Whether One String Is a Permutation of Another', '"aabbcc", "abcabc"', 'true', HM3),
    M(18, 'Find the Extra Character Between Two Strings', '"abcd", "abcde"', 'e', HM3),

    M(19, 'Two Sum — Find Two Numbers That Add Up to a Target', '[2, 7, 11, 15], target 9', '[0, 1]', HM4),
    M(20, 'Find Two Numbers Whose Sum Equals Target', '[3, 2, 4], target 6', '[1, 2]', HM4),
    M(21, 'Find the First Occurrence Index of Each Element', '[4, 2, 4, 3, 2, 5]', '{4: 0, 2: 1, 3: 3, 5: 5}', HM4),
    M(22, 'Find the Last Occurrence Index of Each Element', '[4, 2, 4, 3, 2, 5]', '{4: 2, 2: 4, 3: 3, 5: 5}', HM4),
    M(23, 'Find All Duplicate Elements With Their Indices', '[1, 2, 3, 2, 4, 1]', '{1: [0, 5], 2: [1, 3]}', HM4),
    M(24, 'Find the Majority Element (More Than N/2 Times)', '[2, 2, 1, 1, 1, 2, 2]', '2  (frequency 4)', HM4),

    M(25, 'Group Anagrams Together', '["eat", "tea", "tan", "ate", "nat", "bat"]', '[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]', HM5),
    M(26, 'Group Words by Their First Character', '["apple", "ant", "ball", "bat", "cat"]', '{a: [apple, ant], b: [ball, bat], c: [cat]}', HM5),
    M(27, 'Find the Top K Frequent Elements', '[1, 1, 1, 2, 2, 3], k = 2', '[1, 2]', HM5),
    M(28, 'Find a Subarray With a Given Sum Using Prefix Sum', '[1, 2, 3, 4, 5], target 9', '[2, 3, 4]  (indices 1–3)', HM5),
    M(29, 'Count Subarrays With Sum Equal to K', '[1, 1, 1], k = 2', '2', HM5),
    M(30, 'Find the Longest Subarray With Sum Equal to K', '[10, 5, 2, 7, 1, 9], k = 15', '4  (subarray [5, 2, 7, 1])', HM5),

    // ───────── MORE: from the earlier list, not covered above ─────────
    X(1, 'Find the First Non-Repeating Character in a String', '"swiss"', '"w"', 'Earlier list'),
    X(2, 'Find the First Repeating Character in a String', '"programming"', '"r"', 'Earlier list'),
    X(3, 'Find All Characters That Appear More Than Once', '"programming"', "['r', 'g', 'm']", 'Earlier list'),
  ],
}
