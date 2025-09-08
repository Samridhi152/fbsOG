export const problems = [
  { id: 'two-sum', title: 'Two Sum', tags: ['Array', 'Hash Table'], difficulty: 'Easy', xp: 10, isLive: true },
  { id: 'reverse-linked-list', title: 'Reverse Linked List', tags: ['Linked List', 'Recursion'], difficulty: 'Easy', xp: 15 },
  { id: 'binary-tree-inorder-traversal', title: 'Binary Tree Inorder Traversal', tags: ['Tree', 'DFS', 'Stack'], difficulty: 'Medium', xp: 25 },
  { id: 'median-of-two-sorted-arrays', title: 'Median of Two Sorted Arrays', tags: ['Array', 'Binary Search', 'Divide and Conquer'], difficulty: 'Hard', xp: 50 },
  { id: 'longest-palindromic-substring', title: 'Longest Palindromic Substring', tags: ['String', 'Dynamic Programming'], difficulty: 'Medium', xp: 30 },
  { id: 'container-with-most-water', title: 'Container With Most Water', tags: ['Array', 'Two Pointers'], difficulty: 'Medium', xp: 25 },
  { id: 'merge-k-sorted-lists', title: 'Merge k Sorted Lists', tags: ['Linked List', 'Heap', 'Divide and Conquer'], difficulty: 'Hard', xp: 60 },
  { id: 'word-ladder', title: 'Word Ladder', tags: ['BFS', 'Graph', 'String'], difficulty: 'Hard', xp: 75 },
];

export const problemDetails = {
    'two-sum': {
        title: "Two Sum",
        description: `
<p class="mb-4">Given an array of integers <code>nums</code> and an integer <code>target</code>, return <em>indices of the two numbers such that they add up to <code>target</code></em>.</p>
<p class="mb-4">You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the <em>same</em> element twice.</p>
<p class="mb-4">You can return the answer in any order.</p>
<div class="space-y-4">
    <p><strong>Example 1:</strong></p>
    <pre class="bg-card p-4 rounded-md font-code"><code><strong>Input:</strong> nums = [2,7,11,15], target = 9
<strong>Output:</strong> [0,1]
<strong>Explanation:</strong> Because nums[0] + nums[1] == 9, we return [0, 1].</code></pre>
    <p><strong>Example 2:</strong></p>
    <pre class="bg-card p-4 rounded-md font-code"><code><strong>Input:</strong> nums = [3,2,4], target = 6
<strong>Output:</strong> [1,2]</code></pre>
</div>
`
    },
    'reverse-linked-list': {
        title: "Reverse Linked List",
        description: `
<p class="mb-4">Given the <code>head</code> of a singly linked list, reverse the list, and return <em>the reversed list</em>.</p>
<div class="space-y-4">
    <p><strong>Example 1:</strong></p>
    <pre class="bg-card p-4 rounded-md font-code"><code><strong>Input:</strong> head = [1,2,3,4,5]
<strong>Output:</strong> [5,4,3,2,1]</code></pre>
    <p><strong>Example 2:</strong></p>
    <pre class="bg-card p-4 rounded-md font-code"><code><strong>Input:</strong> head = [1,2]
<strong>Output:</strong> [2,1]</code></pre>
</div>
`
    },
    'binary-tree-inorder-traversal': {
        title: "Binary Tree Inorder Traversal",
        description: `
<p class="mb-4">Given the <code>root</code> of a binary tree, return <em>the inorder traversal of its nodes' values</em>.</p>
<div class="space-y-4">
    <p><strong>Example 1:</strong></p>
    <pre class="bg-card p-4 rounded-md font-code"><code><strong>Input:</strong> root = [1,null,2,3]
<strong>Output:</strong> [1,3,2]</code></pre>
</div>
`
    },
    'median-of-two-sorted-arrays': {
        title: "Median of Two Sorted Arrays",
        description: `
<p class="mb-4">Given two sorted arrays <code>nums1</code> and <code>nums2</code> of size <code>m</code> and <code>n</code> respectively, return <strong>the median</strong> of the two sorted arrays.</p>
<p class="mb-4">The overall run time complexity should be <code>O(log (m+n))</code>.</p>
<div class="space-y-4">
    <p><strong>Example 1:</strong></p>
    <pre class="bg-card p-4 rounded-md font-code"><code><strong>Input:</strong> nums1 = [1,3], nums2 = [2]
<strong>Output:</strong> 2.00000
<strong>Explanation:</strong> merged array = [1,2,3] and median is 2.</code></pre>
</div>
`
    },
    'longest-palindromic-substring': {
        title: "Longest Palindromic Substring",
        description: `
<p class="mb-4">Given a string <code>s</code>, return <em>the longest palindromic substring</em> in <code>s</code>.</p>
<div class="space-y-4">
    <p><strong>Example 1:</strong></p>
    <pre class="bg-card p-4 rounded-md font-code"><code><strong>Input:</strong> s = "babad"
<strong>Output:</strong> "bab"
<strong>Explanation:</strong> "aba" is also a valid answer.</code></pre>
</div>
`
    },
    'container-with-most-water': {
        title: "Container With Most Water",
        description: `
<p class="mb-4">You are given an integer array <code>height</code> of length <code>n</code>. There are <code>n</code> vertical lines drawn such that the two endpoints of the <code>i<sup>th</sup></code> line are <code>(i, 0)</code> and <code>(i, height[i])</code>.</p>
<p class="mb-4">Find two lines that together with the x-axis form a container, such that the container contains the most water.</p>
<p class="mb-4">Return <em>the maximum amount of water a container can store</em>.</p>
<p class="mb-4"><strong>Notice</strong> that you may not slant the container.</p>
<div class="space-y-4">
    <p><strong>Example 1:</strong></p>
    <pre class="bg-card p-4 rounded-md font-code"><code><strong>Input:</strong> height = [1,8,6,2,5,4,8,3,7]
<strong>Output:</strong> 49
<strong>Explanation:</strong> The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water (blue section) the container can contain is 49.</code></pre>
</div>
`
    },
    'merge-k-sorted-lists': {
        title: "Merge k Sorted Lists",
        description: `
<p class="mb-4">You are given an array of <code>k</code> linked-lists <code>lists</code>, each linked-list is sorted in ascending order.</p>
<p class="mb-4"><em>Merge all the linked-lists into one sorted linked-list and return it.</em></p>
<div class="space-y-4">
    <p><strong>Example 1:</strong></p>
    <pre class="bg-card p-4 rounded-md font-code"><code><strong>Input:</strong> lists = [[1,4,5],[1,3,4],[2,6]]
<strong>Output:</strong> [1,1,2,3,4,4,5,6]
<strong>Explanation:</strong> The linked-lists are:
[
  1->4->5,
  1->3->4,
  2->6
]
merging them into one sorted list:
1->1->2->3->4->4->5->6</code></pre>
</div>
`
    },
    'word-ladder': {
        title: "Word Ladder",
        description: `
<p class="mb-4">A <strong>transformation sequence</strong> from word <code>beginWord</code> to word <code>endWord</code> using a dictionary <code>wordList</code> is a sequence of words <code>beginWord -> s<sub>1</sub> -> s<sub>2</sub> -> ... -> s<sub>k</sub></code> such that:</p>
<ul class="list-disc list-inside mb-4 space-y-2">
    <li>Every adjacent pair of words differs by a single letter.</li>
    <li>Every <code>s<sub>i</sub></code> for <code>1 <= i <= k</code> is in <code>wordList</code>. Note that <code>beginWord</code> does not need to be in <code>wordList</code>.</li>
    <li><code>s<sub>k</sub> == endWord</code></li>
</ul>
<p class="mb-4">Given two words, <code>beginWord</code> and <code>endWord</code>, and a dictionary <code>wordList</code>, return <em>the number of words in the <strong>shortest transformation sequence</strong> from</em> <code>beginWord</code> <em>to</em> <code>endWord</code><em>, or</em> <code>0</code> <em>if no such sequence exists.</em></p>
<div class="space-y-4">
    <p><strong>Example 1:</strong></p>
    <pre class="bg-card p-4 rounded-md font-code"><code><strong>Input:</strong> beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
<strong>Output:</strong> 5
<strong>Explanation:</strong> One shortest transformation sequence is "hit" -> "hot" -> "dot" -> "dog" -> "cog", which is 5 words long.</code></pre>
</div>
`
    },
};
