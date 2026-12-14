# BUGS.md – Task 4 Cart Bug Fixes

The six issues below are the defects in the supplied starter cart code and their corrections in the working `js/cart.js`.

| # | Function | What the user sees | Cause in the starter code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | addToCart | Existing item is incorrectly matched / cart data is changed during lookup | `item.id = product.id` assigns instead of comparing | Use `item.id === product.id` | Inspect the find callback and test adding different products |
| 2 | addToCart | Adding an existing product does not increase its quantity | `existing.qty + 1` does not save the result | Use `existing.qty += 1` | Add the same product twice and check the count and total |
| 3 | removeFromCart | Removing one item can remove it and every item after it | `cart.splice(index)` removes from index to the end | Use `cart.splice(index, 1)` | Add several products and remove a middle item |
| 4 | getCartTotal | Console error / invalid total after the loop reaches the end | Loop condition uses `i <= cart.length`, accessing an undefined item | Use `i < cart.length` | Inspect the Console and test cart total |
| 5 | renderCart | Header count shows number of distinct product lines, not total units | Uses `cart.length` instead of summing quantities | Reduce the cart quantities to calculate item count | Add one product twice and another product once |
| 6 | removeFromCart | Removing a product ID that is not in the cart removes the last item | `findIndex` returns `-1`; `splice(-1)` removes the last item | Only splice when `index !== -1` | Run `removeFromCart("P99")` and verify no change |

## Verification cases
- Add Foxtail Millet twice, Groundnut Oil once and Turmeric Powder once: header should show **Cart: 4 items | ₹650.00**.
- Run `removeFromCart("P04")`: header should show **Cart: 3 items | ₹330.00**.
- Run `removeFromCart("P99")`: no change; header remains **Cart: 3 items | ₹330.00**.
- Confirm there are no red errors in the browser Console.

**Note:** The current `js/cart.js` is the corrected working version. For the assessment's commit-history requirement, see `ASSESSMENT_NOTES.md` for how to create the original starter commit and six separate `Fix:` commits.
