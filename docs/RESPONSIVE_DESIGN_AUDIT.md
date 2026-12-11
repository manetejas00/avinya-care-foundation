# Responsive design audit

## Initial gallery table measurements

| Observed viewport | Page scroll width | Table wrapper | Table content |
| ---: | ---: | ---: | ---: |
| 1920 | 1920 | 1610 | 1610 |
| 1440 | 1440 | 1130 | 1130 |
| 1280 | 1280 | 970 | 977 |
| 1024 | 1024 | 990 | 990 |
| 430 | 430 | 396 | 977 |
| 390 | 390 | 356 | 977 |
| 375 | 375 | 341 | 977 |
| 320 | 320 | 286 | 977 |

The tested gallery keeps overflow within its table wrapper. At 320 px the visitor can see about 29% of the table width at once, while actions sit in the final column. A 768 px sample remains pending. The existing tablet and mobile stylesheet also stacks toolbars and sets a 680 px minimum table width. The full screen-by-screen audit and before-and-after screenshots remain pending, so no responsive implementation has begun.

Once the baseline is complete, separate listings suitable for labeled stacked rows from wide records that need a comparison table. Keep table semantics and all fields, expose keyboard-accessible table scrolling where needed, test long text and empty rows, and check menus and dialogs at every requested width.
