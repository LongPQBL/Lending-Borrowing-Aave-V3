# Desktop E2E test plan — Aave V3 demo on Base Sepolia

This is the handoff checklist for a second AI tester. Test the **deployed application**, not only a static design or a mocked provider. UI labels are quoted in English as they appear in the app. The requested scope is desktop at 1440 × 900; mobile is outside this review.

Application: <https://longpqbl.github.io/Lending-Borrowing-Aave-V3/>

Numbered gallery: <https://longpqbl.github.io/Lending-Borrowing-Aave-V3/design-v15-review/>

Chain: Base Sepolia, chain ID 84532.

## 0. Rules for the tester

1. Record each case as **PASS**, **FAIL**, or **BLOCKED**. A screenshot of a modal is evidence of appearance, not proof that its transaction succeeded.
2. Capture the complete desktop viewport before and after every state change. For transactions, record the wallet prompt, transaction hash, receipt status, and updated UI values. Never record a seed phrase, private key, password, or one-time code.
3. Use a disposable test wallet with a small Base Sepolia ETH balance. Keep it separate from any mainnet or personal wallet. Do not send real-value assets.
4. Test the extension path and the automated signer path separately. A real on-chain transaction signed by an automated key does **not** prove the MetaMask popup works.
5. **Current hard blocker:** on 4 December 2026, MetaMask in Chrome profile “Phan Quang Bảo Long” opened for this site but showed “Continue at your own risk” and a phishing/wallet-draining warning. Do not click **Connect anyway** or bypass a browser/wallet security warning. Capture the warning and mark real-extension connection **BLOCKED** until the site warning is investigated and resolved. Continue read-only and controlled-fork cases meanwhile.
6. The Connect wallet modal currently showed **MetaMask twice**. Log this as a separate UI defect. Confirm whether both entries invoke the same provider; do not count duplicate entries as distinct wallets.
7. For a shared Base Sepolia market, do not change the demo oracle merely to create a liquidatable borrower. Use an isolated fork for risk boundaries and stale-position tests. If a separate authorized test changes an oracle, save its original value and restore it in a `finally`/cleanup step.
8. If the tester uses Codex computer use, its browser policy requires a manual handoff for the final wallet confirmation of a financial transaction and for bypassing browser security warnings. The AI may prepare the form and verify the result after control returns; it must not claim that it clicked those steps itself.

## 1. Evidence to collect for every case

| Field | Required evidence |
| --- | --- |
| Context | URL/hash route, viewport, connected address (public address only), chain ID, date/time |
| UI | Screenshot; labels, columns, icons, disabled state, tooltip, modal state |
| Action | Exact button or field changed and input amount; whether it came from wallet or supplied aToken |
| Transaction | Wallet request type, hash, receipt status, explorer link, block number |
| Data | Before/after wallet balance, supplied balance, debt, collateral switch, E-Mode, health factor |
| Result | PASS/FAIL/BLOCKED, reproduction steps, expected versus actual, console/RPC error if relevant |

Read the contract state again after a receipt. A success message alone is insufficient. Keep the screenshots and hashes grouped by case ID below.

## 2. Preflight and wallet

| ID | Actions | Expected result |
| --- | --- | --- |
| P01 | Open the application disconnected at 1440 × 900. | Header has Aave V3, Dashboard, Markets, Liquidations, Activity, Faucet, Base Sepolia, Connect wallet. “Your Positions” shows N/A/no positions rather than fake zero balances. No clipped table or horizontal scroll. |
| P02 | Open **Base Sepolia** in the header. | Menu contains only **TESTNET** and one **Base Sepolia** choice; no explanatory paragraph or empty Mainnet group. Selecting the current network closes it. |
| P03 | Click **Connect wallet**. | Centered modal offers detected wallet providers, Close works, keyboard focus stays inside modal. Check the duplicate MetaMask defect. |
| P04 | Select MetaMask in the correct Chrome profile. | MetaMask receives a connection request. If the phishing warning appears, capture and stop this path as BLOCKED. Do not override it. |
| P05 | After the warning is resolved through an independent process, connect a disposable wallet. | Header shows abbreviated address; dashboard loads that address's positions and Base Sepolia chain. Confirm the full public address in the wallet. |
| P06 | With a controlled wallet on another chain, select Base Sepolia in the network menu. | App requests `wallet_switchEthereumChain`; wallet and app then show Base Sepolia. If rejected, the wrong-network state remains and no transaction starts. |
| P07 | Reject a connection, close/reopen modal, switch account, disconnect/reconnect, and reload. | Rejection is explained. Account-specific positions and Activity never leak from the previously selected address. No stale confirmation remains. |
| P08 | Repeat with no wallet extension and with a delayed provider response. | “No provider” and waiting/error states are understandable; controls cannot silently submit. Use a fixture or dedicated test profile for these branches. |

## 3. Read-only page and component review

| ID | Actions | Expected result |
| --- | --- | --- |
| R01 | Inspect Dashboard disconnected and connected. | Top metrics are **Net worth**, **Net APY**, **Health factor**. Four asset sections are **Your supplies**, **Your borrows**, **Assets to supply**, **Assets to borrow**. Each table column holds one metric; token amounts and USD values have their own visual hierarchy. |
| R02 | Inspect **Borrowing power** with collateral and debt. | Only the segment from zero to **Current LTV** is filled. Current LTV, Max LTV and Liquidation threshold each have distinct, aligned marks and values. Safe, warning and liquidatable colors are visibly different; HF below 1 is critical. |
| R03 | Click every sort indicator in Dashboard tables twice. | Ascending and descending order changes; icon/header aligns with values. Assets to borrow shows **Available** and **Pool liquidity** separately, with USD values below relevant token amounts. |
| R04 | Hover and keyboard-focus info icons. | APY, Net worth, Health factor, Borrowing power, Max LTV, liquidation threshold, penalty and collateral tooltips appear without covering the action being used. |
| R05 | Open **Markets**. Search by symbol/name, change Sort by and Filter, then search for nonsense text. | Summary shows Total market size, Total available, Total borrows. Rows have separate total supply/borrow and APY metrics. Empty search says **No matching assets.** Details opens the chosen asset. |
| R06 | Open each asset detail from Markets and from Dashboard. | Token icon, full asset name/symbol, Base Sepolia, contract link, Reserve size, Available liquidity, Utilization rate and Oracle price are visible. Supply/Borrow panels include APY history, caps and risk parameters. **Your position** groups Supply, Borrow, Withdraw, Repay actions with correct disabled states. |
| R07 | In asset detail, open **Add to wallet**. Choose underlying token and aToken separately; open their contract links. | Two clear choices (`dETH`/`adETH` or `dUSD`/`adUSD`). `wallet_watchAsset` metadata matches contract symbol, decimals and address. Accept, reject and unavailable-wallet responses are shown. |
| R08 | Open **Liquidations** and **Activity** without a wallet. | Liquidations shows borrower lookup and recent scan; Activity asks for a wallet. Neither page presents a false successful transaction. |
| R09 | Interrupt the market RPC, then retry it. | Initial failure shows one warning and **Retry** without empty Dashboard metrics underneath; Markets/asset detail show error instead of “No matching assets”. Retry recovers when RPC returns. Use a controlled network fixture. |
| R10 | Visually inspect every page and modal at 1440 × 900. | Consistent Slate dark palette, contrast for primary/warning/danger buttons, no wrapped buttons, duplicate data, gratuitous copy, misaligned columns, broken token icons or clipped content. |

## 4. Primary signed transaction path

Use small test amounts. Before clicking Confirm, compare the contract, amount, recipient, estimated network fee and selected account in the wallet. Each Confirm below is a **separate wallet request**. If the extension warning from P04 persists, mark this entire extension path BLOCKED and run the automated signer/local-fork path instead.

| ID | Actions | Expected result |
| --- | --- | --- |
| T01 Faucet | Open **Faucet**; request dETH, then dUSD. For each, first Review and then Confirm. | Modal shows each token and wallet balance; a confirmed request adds 1,000 demo tokens and updates wallet balance. Activity records Faucet. Reject and pending states do not claim success. |
| T02 Supply with E-Mode selector | From **Assets to supply**, open dETH **Supply**. Enter `1`, inspect Default and correlated collateral options, LTV/penalty/eligible borrow assets. Change E-Mode inside Supply and back to Default, then verify amount stays `1`. | Category change uses its own Review/Confirm and updates the account category. Supply Review remains clickable after Amount loses focus. Incompatible debt disables category switch. |
| T03 Supply approval and deposit | In Supply use 25%, 50%, 75%, Max and an invalid/over-balance amount, then set `1`. Click **Review Supply**. If allowance is low, confirm token approval, review final fee, then confirm Supply. | Invalid amounts block Review. Approval and Supply are distinct wallet requests. Success stays in the Supply modal with a transaction link and Done; Your supplies and asset detail update to 1 dETH. A second click cannot duplicate the transaction. |
| T04 Collateral | From **Your supplies**, toggle dETH collateral off, then on while debt is zero. | Compact Enable/Disable modal shows projected HF only when debt exists. Review/Confirm updates the switch on-chain for the **entire supplied balance**; the success modal stays concise. |
| T05 Borrow | Open dUSD **Borrow** before/after collateral is enabled; inspect disabled reason and Available bound. Borrow a small amount such as `1`. | No collateral or amount above available borrowing capacity blocks Review. Review shows risk impact; confirmation creates variable debt, dUSD wallet balance and Your borrows row. Current LTV/HF update. |
| T06 Unsafe collateral/withdraw | With debt present, attempt to disable the collateral or withdraw too much. | Review is blocked if projected health factor would be below 1. The app gives a short reason; no wallet request or on-chain change occurs. |
| T07 Repay from wallet | Ensure dUSD wallet balance. Open dUSD **Repay**, leave source as `dUSD Wallet`, repay part of debt (for example `0.4`). | Source chooser is inside the token control. Review, approval if needed, final review and repayment are distinct. Success reports remaining debt at the confirmation block and a transaction link. |
| T08 Repay with aToken | Supply enough dUSD first (for example `10`) to obtain adUSD. Open Repay; choose **adUSD Supplied** from the token control, press Max, Review and Confirm. | Source icon/label switch to adUSD; contract uses aToken repayment. Full repayment clears debt, Your borrows disappears, and HF becomes N/A/no debt. |
| T09 Withdraw | With debt cleared, open dETH **Withdraw**, try percentages/Max and a valid amount such as `0.1`; Review and Confirm. | Bound respects supplied balance and pool liquidity. Confirmed supply/aToken balance decreases; wallet dETH increases; no borrow risk is introduced. |
| T10 Dashboard E-Mode | Click **Manage E-Mode** outside Supply, select correlated category, inspect eligible collateral/borrow assets and projected HF, Review/Confirm, then return to Default. | Current option is disabled for resubmission, incompatible existing debt blocks selection, and success changes on-chain E-Mode. |
| T11 Activity | Open **Activity**, filter Type for Supply, Borrow, Repay, Faucet, Collateral, E-Mode and Approval; reverse Order. Reload. | Each confirmed hash has one row and explorer link; pending/failed rows reconcile correctly. History belongs only to the current address. |

## 5. Liquidator path (separate actors)

Use a local fork or an authorized isolated demo scenario to produce a borrower with Health factor < 1. The borrower and liquidator must be **different wallets**. Avoid changing a shared oracle for a UI-only test.

| ID | Actions | Expected result |
| --- | --- | --- |
| L01 | Borrower supplies collateral and borrows debt. Record balances/HF. | Borrower initially has a valid active position. |
| L02 | In an isolated fork, lower collateral oracle price enough for HF < 1. | Dashboard becomes liquidatable; Liquidations lookup shows borrower HF, Debt and Collateral in separate metrics. Restore original oracle price during cleanup. |
| L03 | Lookup invalid address and a healthy address. Scan recent borrowers. | Invalid input is rejected; healthy/no-debt position has Liquidate disabled; scan indicates its coverage and may be incomplete. |
| L04 | Switch to liquidator wallet, obtain debt token using Faucet, lookup borrower, click **Liquidate**. | Modal has Debt to repay, Collateral to receive, Amount/Max, Receive aTokens, projected Debt repaid/Net received/Protocol fee. |
| L05 | Review, approve debt token if required, review final values and confirm. | Separate approval/liquidation prompts; after receipt, borrower debt decreases, liquidator receives expected collateral or aToken, protocol fee is accounted for, Activity/explorer show one liquidation. |
| L06 | Change borrower's position or oracle after review; attempt confirmation. | Stale review is invalidated and must be repeated. Failed/rejected/pending outcomes never show false success. |

## 6. Cross-flow failure and race matrix

Run controlled browser/RPC fixtures for cases that are impractical or unsafe with a real extension. Keep results labeled **fixture**, **local fork**, or **real extension**.

| ID | Scenario | Expected result |
| --- | --- | --- |
| F01 | Close a modal while wallet approval or receipt is pending; reopen same action. | Old callback cannot submit the reopened modal or reuse a stale review. |
| F02 | Change account or chain between Review and Confirm. | Confirmation is blocked/reset; no transaction is signed for the wrong address or chain. |
| F03 | Change amount, Max, percentage, source token, collateral choice or E-Mode after Review. | Review key resets and simulation/fee are recalculated before Confirm. |
| F04 | Reject wallet request, trigger RPC timeout, revert, replacement or unknown receipt. | Explicit error/pending/recovery state; no success claim and no duplicate send on retry. Check Activity and `View transaction` when a hash exists. |
| F05 | Double-click Review/Confirm or open a second tab with the same wallet. | Submission lock allows no duplicate transaction. |
| F06 | Load stale balances/allowance, then change on-chain state before Confirm. | Transaction is revalidated or fails clearly; stale optimistic balance is not presented as final. |
| F07 | Test wrong network, no provider, delayed provider, duplicate provider announcement and provider events after disconnect. | Correct selected wallet only; no ghost connection or extra MetaMask item. |
| F08 | View a pending/unknown intent after reload; use recovery controls only after checking wallet and explorer. | App preserves status and explains that clearing an unresolved intent may permit a duplicate. |

## 7. Numbered 86-state coverage

Capture or inspect **each numbered state** in the [gallery](../design-v15-review/index.html). Record its evidence type. The current gallery contains 17 local-fork captures, 68 fork/controlled-wallet-or-receipt captures and one simulated E-Mode bitmap (#74). Do not relabel them as 86 real-extension tests.

| IDs | State family |
| --- | --- |
| 1–15 | Dashboard, Markets, asset detail, Liquidations, Activity, disconnected/connected risk, loading/error/empty and network selector |
| 16–21 | Terminology tooltips: default, APY, LTV, threshold, penalty, collateral |
| 22–28 | Wallet default/pending/error/no-provider/wrong-network/connected and unresolved transaction recovery |
| 29–32 | Faucet default, pending, success, error |
| 33–42 | Supply empty, default, review, approval, approval pending, final review, pending, success, error, rejected |
| 43–49 | Withdraw empty, default, review, pending, success, error, rejected |
| 50–56 | Borrow empty, default, review, pending, success, error, rejected |
| 57–67 | Repay empty, default, source, review, approval, approval pending, final review, pending, success, error, rejected |
| 68–72 | Collateral default, enable, pending, success, error; add unsafe-disable check from T06 |
| 73–77 | E-Mode default, incompatible, pending, success, error |
| 78–85 | Liquidation default, review, approval, final review, changed, pending, success, error |
| 86 | Add to wallet menu |

## 8. Existing automated checks

From `ui/`, with a local Vite server running on port 5173:

```bash
npm test
npm run test:ui-extra
npm run build
```

`npm run test:fork` requires a local Base Sepolia fork and its RPC environment variables. `npm run test:onchain` **sends real Base Sepolia transactions**, including the separate liquidation test that temporarily changes the demo oracle. Run it only with an authorized disposable signer and confirm the oracle is restored. Never paste signer credentials into an AI conversation or commit them.

## 9. Exit criteria and report format

The tester may report **fully verified with a real extension** only after P04–P07, T01–T11 and the relevant L cases have visible wallet/receipt evidence. Otherwise report the exact blocked cases. Every one of the 86 image IDs must have a visual verdict; controlled states must retain their controlled label. Include a defect list with severity, reproduction steps, screenshot, expected/actual behavior and whether the defect was fixed and retested.

Recommended final summary:

```text
Environment: Chrome profile, wallet extension/version, public wallet address, Base Sepolia chain ID, app commit
Real-extension cases: passed / failed / blocked
Real on-chain receipts: passed / failed / not run
Local-fork and fixture cases: passed / failed
86 visual states: reviewed / failed / missing
Critical blockers: MetaMask site warning, duplicate MetaMask entry, any new defects
Oracle restored: yes / no / not changed
Links: screenshots, transaction hashes, CI run, defect tickets or commits
```
