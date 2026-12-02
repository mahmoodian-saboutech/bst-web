# پیاده‌سازی د.د.ج

- هر راس درون د.د.ج دارای یک برچسب، اشاره‌گر به بچه‌ی چپ، اشاره‌گر به بچه‌ی راست و اشاره‌گر به پدرش است.
- به غیر از راس ریشه، بقیه‌ی راس‌ها حتماً پدر خواهند داشت.

```python
class Node:
    def __init__(self, label, parent):
        self.label = label
        self.parent = parent
        self.leftChild = None
        self.rightChild = None

    def __str__(self):  # Returns the path from root to node
        if self.parent:
            return str(self.parent) + " " + str(self.label)
        else:
            return str(self.label)
```
