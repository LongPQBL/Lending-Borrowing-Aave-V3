# Desktop design review — Aave-inspired lending demo

Status: visual exploration, not production UI or verified implementation. Example values are illustrative. Desktop only.

## Reference evidence

Aave interface source was examined at commit `1f4e256234884bf7da4d0264214deb48204a4035`. The browser was unavailable during an earlier session; Aave Base Sepolia was subsequently inspected directly, and one testnet Borrow was completed with user confirmation. See the testnet interaction record below.

- [Dashboard top panel](https://github.com/aave/interface/blob/1f4e256234884bf7da4d0264214deb48204a4035/src/modules/dashboard/DashboardTopPanel.tsx): Net worth, Net APY, conditional Health factor and Available rewards. The demo should show rewards only if supported by its data and contracts.
- [Supplied positions](https://github.com/aave/interface/blob/1f4e256234884bf7da4d0264214deb48204a4035/src/modules/dashboard/lists/SuppliedPositionsList/SuppliedPositionsList.tsx): Balance, APY and Collateral totals and collateral column.
- [Borrowed positions](https://github.com/aave/interface/blob/1f4e256234884bf7da4d0264214deb48204a4035/src/modules/dashboard/lists/BorrowedPositionsList/BorrowedPositionsList.tsx): Balance, APY, Borrow power used and conditional E-Mode.
- [Dashboard layout](https://github.com/aave/interface/blob/1f4e256234884bf7da4d0264214deb48204a4035/src/modules/dashboard/DashboardContentWrapper.tsx).

## Review requirements

- Dark desktop DeFi style, restrained text and flat surfaces. Two independent columns: supplied positions above assets to supply; borrowed positions above assets to borrow.
- One measurement per column, aligned headers and values, sort icon aligned to the start of its data, no Actions heading. Icons for demo tokens must not imply dETH or dUSD are actual ETH or USDC.
- Net APY must be derived from actual supported rates and positions, with a definition tooltip. Don't present a placeholder as live data.
- Borrowing power uses one common scale. Current LTV, Max LTV and liquidation threshold point to exact positions, including when markers are close. Communicate warning and liquidation using text as well as color.
- Modal amount labels and source balance are above their field. Repay source is selected from the token control. Display before/after risk and debt where applicable. Do not append a USD equivalent to network fee or remaining debt.
- The user has not approved mobile design. Never treat generated image text, example amounts, token icons or mock interactions as authoritative.

## Scope and status

The image boards in this folder are concept explorations and must be visually reviewed. They are not exhaustive state coverage. A complete review requires individual images for every page and state (empty, loading, error, transaction review, approval, pending, success, rejection, wallet/network cases, E-Mode, collateral and liquidation), checked against Aave and the demo's actual capabilities. Do not present a complete score for accessibility, performance or interaction based on a bitmap.

- [Dashboard page source (Your Positions)](https://github.com/aave/interface/blob/1f4e256234884bf7da4d0264214deb48204a4035/pages/dashboard.page.tsx): the page title is **Your Positions**.

## Concept images — not approved

![Dashboard concept](dashboard-concept-unapproved.png)

Known defects: missing Your Positions, demo symbols and numbers are incorrect, missing exact marker connections and action buttons, and collateral switches are wrongly shown for assets to supply. This cannot be used as the final specification.

![Transaction modal concepts](transaction-concepts-unapproved.png)

Known defects: some extra subtitles, incorrect balance labels for borrow/withdraw and placeholder logos; the contact sheet does not illustrate all transaction states. Verify every field and state against the real app.

![Other screen concepts](other-screens-concepts-unapproved.png)

Known defects: inconsistent navigation and brand, unnecessary descriptions, wrong demo symbol and unverified example values. This is a direction sketch only.

## Testnet interaction record — 4 December 2026

Reference: Aave V3, Base Sepolia, Test Mode, connected browser wallet. Values and wallet data are deliberately omitted from the design examples.

| Screen or state | Observation |
|---|---|
| Dashboard | Your Positions; top Net worth, Net APY, Health factor and Available rewards; two independent columns with four sections. Supply summary includes Balance, APY, Collateral; borrow summary includes Balance, APY, Borrow power used and E-Mode. |
| Risk details | Separate health-factor and current-LTV visual scales; markers for current, max LTV and liquidation threshold. |
| Supply | Amount, available, max, collateral category options and their LTV / penalty / eligible assets, supply APY, collateralization, health factor, network fee. |
| Borrow | Empty amount disables submit; entering a valid amount previews health factor before/after and enables submit. |
| Borrow success | A testnet borrow of 0.0001 cbETH was signed by the user; confirmation displayed amount, Add to wallet, Review Transaction and Done. Dashboard debt and wallet balance updated. |
| Withdraw | Supply balance and remaining supply. WETH unwrap is specific to Aave native-token support and is not assumed for the demo. |
| Repay | Source selector lists the wallet token and aToken; Max with insufficient funds shows residual-debt warning and a separate Approve action before Repay. |
| Collateral | Disabling can be blocked with an explanation when it would make the position unsafe. |
| E-Mode | Category selector, max LTV, projected health factor, collateral/borrowable asset table, fee and switch action. |
| Markets | Market totals, search, wallet filter, sortable supply/borrow columns and Details. |
| Asset details | Reserve size, liquidity, utilization, oracle price, supply/borrow data, risk parameters, user position. |
| Faucet | Test assets, wallet balance and a Faucet action per token. User previously requested a modal for this project. |
| Transaction history | Grouped transactions with asset, amount, date/time and explorer link, plus filters/export. |

**Not verified:** every possible asset/category and error condition; pending and rejected wallet states; successful Supply, Withdraw, Repay, liquidation, collateral and E-Mode transactions in this pass. No claim is made that every button or state was tested. Data, APR/APY, fee, contract capabilities and copy must be checked against the demo before implementation.

## Typography direction

Use Inter as the working candidate, informed by [Aave's interface configuration](https://github.com/aave/interface/blob/1f4e256234884bf7da4d0264214deb48204a4035/src/ui-config/funkit/funkitConfig.tsx) and [Uniswap's widgets](https://github.com/Uniswap/widgets/blob/main/src/assets/fonts.scss). A font choice alone does not establish visual quality. Use consistent small labels, restrained weight, tabular numerals for financial data, aligned numeric columns and consistent row spacing. Sizes and contrast remain subject to visual review and measurement; no responsive or accessibility pass is claimed for generated images.

## Desktop design studies after live Aave research

These five boards are generated exploratory images, not pixel-exact final designs and not functional screens. The numbers and addresses are illustrative. Issues observed during review are listed below; none of these images should be treated as approved.

### Dashboard

![Dashboard study](dashboard-study.png)

**Needs correction:** Borrowing power bar and dollar totals do not match the sample position; labels do not identify the three markers. Repeated underlying/aToken and debt columns add noise. Several sortable headings and E-Mode are missing. Demo token marks and wallet address are placeholders.

### Supply / Borrow / Withdraw / Repay

![Transaction study](transactions-study.png)

**Needs correction:** background navigation is inconsistent with the dashboard; amount labels and balances are not laid out as requested; risk calculations, fee formatting and token icons are only illustrative. Four core modal states only, not their full state machines.

### Modal source, warnings and success

![State study](states-study.png)

**Needs correction:** warning example gives mutually inconsistent balances; approval must not be offered for an invalid amount. Source menu should open from the token control inside the amount field. Fee and risk values require calculation and review. No transaction should be inferred from this illustration.

### Markets, detail and activity

![Markets study](markets-study.png)

**Needs correction:** brand/navigation differs from the other boards; detail and activity content, charts, and filters require matching to implemented capabilities. Asset amounts, rates and totals are example values only.

### Connect, network, faucet and E-Mode

![Wallet study](wallet-study.png)

**Needs correction:** network choices and E-Mode category are invented; wallet integrations are a proposed concept only. Faucet amounts, asset icons and formatting require correction. Not all dialog states are shown.

### Review and coverage

Priority findings: (1) inconsistent navigation and branding across boards; (2) generated arithmetic and borrowing-power bar disagree; (3) wallet / E-Mode / network capabilities are not verified; (4) alignment, sort indicators and token presentation need a proper editable design system; (5) only a selection of states was generated. A bitmap cannot be audited for keyboard accessibility, dynamic behavior or responsive performance. The full state inventory, independent visual review, completed final screens and UI implementation remain outstanding.

### Additional direct Aave interaction

On Base Sepolia Test Mode, entering an amount larger than the available USDC supply balance was clamped to the available balance in the observed session. The percentage menu presented 25%, 50% and 75%; selecting 50% populated the input and recomputed the projected health factor. The supplied-asset extra menu exposed Details (Swap was disabled in this testnet state). The connected-wallet panel provided connected status, address, network switch and disconnect. Network and category choices in the independent demo must follow the user's requested navigation and the demo's configured networks rather than pretending the Aave mainnet list is deployed in this project.

## Application test evidence (local implementation)

On 4 December 2026, `npm test` completed with exit code 0 against a local Vite server. `npm run test:fork` completed with exit code 0 using a local Anvil fork of Base Sepolia and a separate local Vite server. The fork suite exercised wallet, faucet, supply, collateral, E-Mode, borrow, aToken repayment, withdraw, liquidation, wallet rejection and account/network-change safety. Fork balances and transactions were local. This verifies the existing application under those tests, not the static v3 design studies or every possible button, wallet, account, network and chain condition.

## Consolidated review

[Open the standalone desktop review](desktop-review.html): 86 listed states plus Faucet review and a multiwallet discovery concept, each as an embedded image. [Open the inventory](inventory.md) to navigate by state. These remain static, unapproved designs; the screenshots do not execute actions. The multiwallet discovery concept is not implemented. Repay source uses a separate illustrative position with 100 adUSD supplied and disabled as collateral, 400 dUSD in the wallet and 1,000 dUSD debt.
