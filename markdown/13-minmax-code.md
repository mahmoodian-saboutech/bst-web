# پیاده‌سازی پیداکردن مقدار کمینه و بیشینه

- اگر از ریشه شروع کنیم و به سمت بچه‌ی چپ هر راس حرکت کنیم تا به راسی مانند \(v\) برسیم که بچه‌ی چپ نداشته باشد، راس \(v\) مقدار کمینه را در بین راس‌های د.د.ج خواهد داشت.
- به طور مشابه اگر به جای حرکت به سمت بچه‌ی چپ، به سمت بچه‌ی راست حرکت کنیم راس بیشینه را خواهیم داشت.

```python
def findMin(node):
    if node.leftChild is None:
        return node
    else:
        return findMin(node.leftChild)

def findMax(node):
    if node.rightChild is None:
        return node
    else:
        return findMax(node.rightChild)
```
