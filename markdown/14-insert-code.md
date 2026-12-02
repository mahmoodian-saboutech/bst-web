# پیاده‌سازی عملیات درج

```python
def insert(node, value):
    if value < node.label:
        if node.leftChild != None:
            insert(node.leftChild, value)
        else:
            node.leftChild = Node(value, node)
    else:
        if node.rightChild != None:
            insert(node.rightChild, value)
        else:
            node.rightChild = Node(value, node)
```

منبع شکل کد روی اسلاید: `www.penjee.com`
