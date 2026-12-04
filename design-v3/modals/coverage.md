# Desktop modal state coverage

These are static visual studies in [states.html](states.html), not working transactions or approved production specifications. The controls, addresses, balances, fees and status messages are examples. Every item below has a separate labeled card; that does not establish that the demo can reach it or that it has been tested. The inventory in `../inventory.md` remains open pending independent review and implementation validation.

| Flow | Separate state cards |
| --- | --- |
| Supply | empty, default, review, approval, approval-pending, final-review, pending, success, error, rejected |
| Withdraw | empty, default, review, pending, success, error, rejected |
| Borrow | empty, default, review, pending, success, error, rejected |
| Repay | empty, default, source, review, approval, approval-pending, final-review, pending, success, error, rejected |
| Collateral | default, enable, pending, success, error; the earlier [board](index.html) also shows a blocked disable example |
| E-Mode | default, incompatible, pending, success, error |
| Liquidation | default, review, approval, final-review, changed, pending, success, error |

## Example assumptions

The four transaction flows use a hypothetical default-mode position: 1 dETH supplied and enabled, dETH at $2,000, 1,000 dUSD debt at $1, 75% maximum LTV and 80% liquidation threshold. Health factor starts at 1.60. Adding 0.1 dETH gives 1.76, withdrawing 0.1 gives 1.44, borrowing 200 dUSD gives approximately 1.33, and repaying 200 gives 2.00. The borrow amount available is an upper bound from LTV alone; reserve liquidity, caps and current chain values may make it lower. Wallet balances and 0.0001 ETH fees are hypothetical, and interest is ignored.

The Repay source example selects 100 supplied dUSD with collateral disabled, leaving 900 dUSD debt and an estimated 1.78 health factor. The Repay source menu also shows 100 supplied dUSD with collateral disabled; the supplied source is selected for a 100 dUSD repayment, giving 900 dUSD remaining debt and a health factor of approximately 1.78. Collateral enable uses a separate no-debt position. E-Mode shows the initial Demo correlated configuration (90% LTV, 93% threshold), yielding 1.86 for the sample position. Its incompatible card is conditional: both demo assets are initially eligible, so this state is not established as currently reachable. Liquidation uses a separate hypothetical unhealthy borrower; 200 dUSD at the example prices and a 5% gross bonus yields 0.105 dETH before protocol fee. Net collateral is deliberately unavailable, and the review action is disabled until calculated. All estimates and category settings need live-chain confirmation.

## Review limits

Chrome desktop captures at 1440px were visually inspected for Supply, Repay and Liquidation; Collateral and E-Mode captures are provided as additional references. The board is generated from editable HTML, CSS and JavaScript and is not wired to application code. No wallet, chain, keyboard, accessibility, responsiveness or functional tests were performed. Token glyphs are typographic demo placeholders; no logo authenticity is claimed. Error cards are generic designs and need mapping to actual failure and recovery paths. The 15-card overview in `index.html` is an earlier independent study, with separate example figures.

## Individual exports

The [individual](individual/) folder contains 53 PNG captures named by flow and inventory state. Each was rendered at 600 × 800 CSS pixels in a desktop browser. Automated geometry checks found one card per capture, no horizontal overflow, no modal overflow, and the full card within the viewport. Captures are visual artifacts only; no functional testing was performed.
