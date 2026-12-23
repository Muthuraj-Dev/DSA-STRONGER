// Pattern 2 — HashMap / HashSet
const q = (id, title, input, expected, note = '') => ({ id, title, input, expected, note })

export const pattern2 = {
  id: 'p2',
  name: 'HashMap / HashSet',
  blurb: 'Lookup, frequency counting, duplicate detection and fast retrieval. Decide: Map (store a value per key) or Set (just membership)?',
  problems: [
    // Level 1 – Basic
    q(1, 'Find Whether an Array Contains a Duplicate', '[1, 2, 3, 4, 2]', 'true', 'Level 1 · Basic'),
    q(2, 'Find the Frequency of Each Element in an Array', '[1, 2, 2, 3, 3, 3, 4]', '{1: 1, 2: 2, 3: 3, 4: 1}', 'Level 1 · Basic'),
    q(3, 'Find the First Repeating Element in an Array', '[10, 5, 3, 4, 3, 5, 6]', '5', 'Level 1 · Basic. Your list said 10, but 10 never repeats. Reading "first element whose value repeats" gives 5 (3 is the one whose 2nd copy appears first). Pick one reading and stay with it.'),
    q(4, 'Find the First Non-Repeating Element in an Array', '[4, 5, 1, 2, 1, 4, 5]', '2', 'Level 1 · Basic'),
    q(5, 'Find the Number of Distinct Elements in an Array', '[1, 2, 2, 3, 4, 4, 5]', '5', 'Level 1 · Basic'),
    q(6, 'Check Whether Two Arrays Have the Same Elements (Including Frequency)', 'Array 1: [1, 2, 2, 3], Array 2: [3, 2, 1, 2]', 'true', 'Level 1 · Basic'),
    q(7, 'Find All Duplicate Elements in an Array', '[1, 2, 3, 2, 4, 5, 1, 6]', '[1, 2]', 'Level 1 · Basic'),
    q(8, 'Find the Most Frequent Element in an Array', '[1, 3, 2, 3, 4, 3, 2, 2, 2]', '2', 'Level 1 · Basic'),
    // Level 2 – Lookup & Search
    q(9, 'Two Sum – Find Two Numbers That Add Up to a Target', 'Numbers: [2, 7, 11, 15], Target: 9', 'Indices: [0, 1]', 'Level 2 · Lookup. Store value → index; look up target - current.'),
    q(10, 'Find the Missing Number Using a HashSet', '[1, 2, 4, 5, 6]  (numbers are from 1 to 6)', '3', 'Level 2 · Lookup'),
    q(11, 'Find the Intersection of Two Arrays', 'Array 1: [1, 2, 2, 3, 4], Array 2: [2, 2, 4, 5]', '[2, 4]  (unique common elements)', 'Level 2 · Lookup'),
    q(12, 'Find the Union of Two Arrays', 'Array 1: [1, 2, 2, 3], Array 2: [3, 4, 4, 5]', '[1, 2, 3, 4, 5]', 'Level 2 · Lookup'),
    q(13, 'Find Elements Present in One Array but Not the Other', 'Array 1: [1, 2, 3, 4, 5], Array 2: [3, 4, 6]', '[1, 2, 5]  (elements in Array 1 only)', 'Level 2 · Lookup'),
    q(14, 'Find the Common Elements in Three Arrays', 'Array 1: [1, 5, 10, 20, 40], Array 2: [6, 7, 20, 80], Array 3: [3, 4, 15, 20, 30, 70]', '[20]', 'Level 2 · Lookup'),
    q(15, 'Find the Element That Appears Only Once When All Others Appear Twice', '[4, 1, 2, 1, 2]', '4', 'Level 2 · Lookup'),
    // Level 3 – Frequency & Strings
    q(16, 'Check Whether Two Strings Are Anagrams', 'String 1: "listen", String 2: "silent"', 'true', 'Level 3 · Frequency & Strings'),
    q(17, 'Find the First Non-Repeating Character in a String', '"swiss"', '"w"', 'Level 3 · Frequency & Strings'),
    q(18, 'Find the First Repeating Character in a String', '"programming"', '"r"', 'Level 3 · Frequency & Strings'),
    q(19, 'Find the Most Frequent Character in a String', '"banana"', '"a"', 'Level 3 · Frequency & Strings'),
    q(20, 'Check Whether Two Strings Have the Same Character Frequencies', 'String 1: "aabbcc", String 2: "abcabc"', 'true', 'Level 3 · Frequency & Strings'),
    q(21, 'Find All Characters That Appear More Than Once', '"programming"', "['r', 'g', 'm']", 'Level 3 · Frequency & Strings'),
    q(22, 'Find the Difference Between Two Strings (Find the Extra Character)', 'String 1: "abcd", String 2: "abcde"', '"e"', 'Level 3 · Frequency & Strings'),
    // Level 4 – Advanced
    q(23, 'Group Anagrams Together', '["eat", "tea", "tan", "ate", "nat", "bat"]', '[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]', 'Level 4 · Advanced. Key idea: sorted word (or letter counts) as the map key.'),
    q(24, 'Find the Longest Consecutive Sequence in an Array', '[100, 4, 200, 1, 3, 2]', 'Length: 4, Sequence: [1, 2, 3, 4]', 'Level 4 · Advanced. Only start counting from a number whose (n - 1) is not in the set.'),
    q(25, 'Find All Pairs Whose Sum Equals a Given Target', 'Numbers: [1, 5, 7, -1, 5], Target: 6', '[(1, 5), (-1, 7)]  (unique value pairs)', 'Level 4 · Advanced'),
    q(26, 'Find the Subarray With a Given Sum (Using Prefix Sum + HashMap)', 'Numbers: [1, 2, 3, 7, 5], Target: 12', 'Subarray: [2, 3, 7]', 'Level 4 · Advanced. Store prefixSum → index; look for prefix - target.'),
    q(27, 'Find the Number of Subarrays With Sum Equal to K', 'Numbers: [1, 1, 1], K: 2', '2', 'Level 4 · Advanced. Map of prefixSum → how many times seen.'),
    q(28, 'Find the Longest Subarray With Sum Equal to K', 'Numbers: [1, 2, 3, 0, 3, 2, 1], K: 6', 'Length: 4, Subarray: [1, 2, 3, 0]', 'Level 4 · Advanced. Another length-4 subarray exists ([0, 3, 2, 1]); the expected one is the earliest. Store only the FIRST index of each prefix sum.'),
    q(29, 'Find the Pair of Elements With a Given Difference', 'Numbers: [1, 5, 3, 4, 2], Difference: 2', '[(1, 3), (3, 5), (2, 4)]', 'Level 4 · Advanced'),
    q(30, 'Find the Majority Element (Element Appearing More Than N/2 Times)', '[2, 2, 1, 1, 1, 2, 2]', '2', 'Level 4 · Advanced'),
  ],
}
