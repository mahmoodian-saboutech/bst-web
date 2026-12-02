# How to search a binary search tree?

شکل کنار گام‌ها: ریشه‌ی `E`، زیردرخت چپ با گره‌های `C`، `A`، `D`، `B` و زیردرخت راست با گره‌های `H`، `F`، `I`، `G`، `J`.

- همه‌ی مقدارهای زیردرخت چپ از مقدار ریشه کوچک‌ترند.
- همه‌ی مقدارهای زیردرخت راست از مقدار ریشه بزرگ‌ترند.

(1) Start at the root.

(2) Compare the value of the item you are searching for with the value stored at the root.

(3) If the values are equal, then *item found*; otherwise, if it is a leaf node, then *not found*.
