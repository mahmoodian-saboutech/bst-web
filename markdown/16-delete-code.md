# پیاده‌سازی عملیات حذف (۱)

```python
def replaceNodeInParent(oldNode, newNode):
    if root == oldNode:
        root = newNode
    if oldNode.parent:  # oldNode is not root
        if oldNode == oldNode.parent.leftChild:
            oldNode.parent.leftChild = newNode
        else:
            oldNode.parent.rightChild = newNode
    if newNode:
        newNode.parent = oldNode.parent

def delete(node, value):
    if node is None:
        return

    if node.label < value:
        delete(node.rightChild, value)
    elif node.label > value:
        delete(node.leftChild, value)
    else:  # node to be deleted is found
        if node.leftChild and node.rightChild:  # has 2 children
            newNode = findMin(node.rightChild)
            node.label = newNode.label
            delete(newNode, newNode.label)  # delete the new node
        elif node.leftChild:
            replaceNodeInParent(node, node.leftChild)
        else:
            replaceNodeInParent(node, node.rightChild)
            # This works when node.rightChild is also None
```
