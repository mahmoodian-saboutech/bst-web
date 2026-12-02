# Run Time

| | unsorted array | sorted array | linked list | BST |
| --- | --- | --- | --- | --- |
| insert | find + \(O(1)\) | \(O(n)\) | find + \(O(1)\) | \(O(\text{height})\) |
| find | \(O(n)\) | \(O(\log n)\) | \(O(n)\) | \(O(\text{height})\) |
| delete | find + \(O(1)\) | \(O(n)\) | find + \(O(1)\) | \(O(\text{height})\) |

BST’s looking good for shallow trees, *i.e.* the depth \(h\) is small (\(\log n\)), otherwise as bad as a linked list!
