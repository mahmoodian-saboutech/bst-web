# پیاده‌سازی جست‌وجو

```python
def search(node, label):
    if node is None or node.label == label:
        return node
    elif node.label > label:
        return search(node.leftChild, label)
    else:
        return search(node.rightChild, label)
```

در صورتی که جست‌وجو موفقیت‌آمیز باشد، تابع به ما راس با مقدار مورد نظر را برمی‌گرداند، اما در صورتی که جست‌وجو موفقیت‌آمیز نباشد، `None` برگردانده می‌شود.
