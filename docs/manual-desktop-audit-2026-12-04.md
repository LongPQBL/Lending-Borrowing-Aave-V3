# Desktop UI and flow audit — 4 December 2026

The 86 desktop states were inspected individually. The gallery is a visual review set; a screenshot by itself is not proof of a wallet transaction. The application was also exercised in a desktop browser, with signed Base Sepolia transactions for the core flows.

Audit count: 86 images reviewed, 86 image paths present, 17 fork captures, 68 controlled captures and one simulated bitmap capture. Six groups of defects were corrected; no missing gallery image remains. Browser extension wallet behavior remains fixture evidence.

## Corrections

- Network selector now contains only the Testnet heading and Base Sepolia choice; the explanatory line and unused Mainnet section were removed. Selecting Base Sepolia asks a connected wallet on another chain to switch networks.
- Supply E-Mode selection no longer clears its status when Amount loses focus. This prevented a click from reaching Review Supply when the modal shifted.
- Enable and Disable collateral use concise copy; unsafe disable blocks review when projected health factor falls below 1.
- Activity rows, borrower metrics, liquidation preview, token menu and transaction fees were realigned or shortened.
- An initial market RPC failure shows one warning and Retry, without empty Dashboard metrics underneath.
- Modal focus opens on Close, preventing a tooltip from obscuring content.

## Verification

- `npm test`: passed.
- `npm run test:ui-extra`: passed.
- `npm run build` and review packaging: passed; the manifest contains 86 existing image files.
- Signed Base Sepolia UI path: Faucet, E-Mode, Supply, collateral toggle, Borrow, Repay with aToken and Withdraw passed. The run used a controlled browser wallet backed by a real signing key.
- Signed Base Sepolia liquidation with separate borrower and liquidator wallets passed; the test restored the oracle price in its cleanup block.
- GitHub Pages deployment for commit `2d7ac7f` passed [CI](https://github.com/LongPQBL/Lending-Borrowing-Aave-V3/actions/runs/47312883862). Public smoke check loaded all 86 image URLs, opened Supply, and confirmed the compact network menu.

## Evidence limits

- 17 images use a local Base Sepolia fork, 68 also use controlled wallet or receipt behavior, and state 74 uses a simulated E-Mode bitmap. These are UI state evidence, not 86 separate live wallet transactions.
- Wallet extension visuals and pending/rejected paths were exercised with fixtures. The core signed path above used actual Base Sepolia receipts.
- Screenshots show different controlled states and may predate the latest minor interaction fixes; the deployed app is the current implementation.

## State gallery

[Open the numbered visual gallery](../design-v15-review/index.html)

| # | State | Image | Evidence |
| ---: | --- | --- | --- |
| 1 | Dashboard / default | [View](../design-v14-review/live-desktop/dashboard-position.png) | Fork |
| 2 | Markets / default | [View](../design-v14-review/live-desktop/markets.png) | Fork |
| 3 | Asset details / default | [View](../design-v14-review/live-desktop/asset-detail.png) | Fork |
| 4 | Liquidations / default | [View](../design-v14-review/live-desktop/liquidations.png) | Fork |
| 5 | Activity / default | [View](../design-v15-review/captures/activity-default.png) | Fork + controlled state |
| 6 | Dashboard · disconnected / empty | [View](../design-v14-review/live-desktop/dashboard-disconnected.png) | Fork |
| 7 | Dashboard · connected / warning | [View](../design-v15-review/captures/dashboard-warning.png) | Fork + controlled state |
| 8 | Dashboard · connected / liquidatable | [View](../design-v15-review/captures/dashboard-liquidatable.png) | Fork + controlled state |
| 9 | Dashboard · connected / no-debt | [View](../design-v15-review/captures/dashboard-no-debt.png) | Fork + controlled state |
| 10 | Dashboard · data / table-loading | [View](../design-v15-review/captures/dashboard-loading.png) | Fork + controlled state |
| 11 | Dashboard · data / table-error | [View](../design-v15-review/captures/dashboard-error.png) | Fork + controlled state |
| 12 | Markets · no results / empty | [View](../design-v15-review/captures/markets-empty.png) | Fork + controlled state |
| 13 | Markets · no results / loading | [View](../design-v15-review/captures/markets-loading.png) | Fork + controlled state |
| 14 | Markets · no results / error | [View](../design-v15-review/captures/markets-error.png) | Fork + controlled state |
| 15 | Network selector / default | [View](../design-v15-review/captures/network-selector.png) | Fork + controlled state |
| 16 | Terminology tooltip / default | [View](../design-v15-review/captures/tooltip-health.png) | Fork + controlled state |
| 17 | Terminology tooltip / apy | [View](../design-v15-review/captures/tooltip-apy.png) | Fork + controlled state |
| 18 | Terminology tooltip / ltv | [View](../design-v15-review/captures/tooltip-ltv.png) | Fork + controlled state |
| 19 | Terminology tooltip / threshold | [View](../design-v15-review/captures/tooltip-threshold.png) | Fork + controlled state |
| 20 | Terminology tooltip / penalty | [View](../design-v15-review/captures/tooltip-penalty.png) | Fork + controlled state |
| 21 | Terminology tooltip / collateral | [View](../design-v15-review/captures/tooltip-collateral.png) | Fork + controlled state |
| 22 | Connect wallet / default | [View](../design-v14-review/live-desktop/wallet-options.png) | Fork |
| 23 | Connect wallet / pending | [View](../design-v15-review/captures/wallet-pending.png) | Fork + controlled state |
| 24 | Connect wallet / error | [View](../design-v15-review/captures/wallet-error.png) | Fork + controlled state |
| 25 | Connect wallet / no-provider | [View](../design-v15-review/captures/wallet-no-provider.png) | Fork + controlled state |
| 26 | Connect wallet / wrong-network | [View](../design-v15-review/captures/wallet-wrong-network.png) | Fork + controlled state |
| 27 | Connected wallet / default | [View](../design-v15-review/captures/wallet-connected.png) | Fork + controlled state |
| 28 | Unresolved transaction recovery / default | [View](../design-v15-review/captures/transaction-recovery-actual.png) | Fork + controlled state |
| 29 | Faucet / default | [View](../design-v14-review/live-desktop/faucet.png) | Fork |
| 30 | Faucet / pending | [View](../design-v15-review/captures/faucet-pending.png) | Fork + controlled state |
| 31 | Faucet / success | [View](../design-v15-review/captures/faucet-success.png) | Fork + controlled state |
| 32 | Faucet / error | [View](../design-v15-review/captures/faucet-error.png) | Fork + controlled state |
| 33 | Supply / empty | [View](../design-v14-review/live-desktop/supply.png) | Fork |
| 34 | Supply / default | [View](../design-v14-review/live-desktop/supply-amount.png) | Fork |
| 35 | Supply / review | [View](../design-v15-review/captures/supply-review.png) | Fork + controlled state |
| 36 | Supply / approval | [View](../design-v15-review/captures/supply-approval-actual.png) | Fork + controlled state |
| 37 | Supply / approval-pending | [View](../design-v15-review/captures/supply-approval-pending.png) | Fork + controlled state |
| 38 | Supply / final-review | [View](../design-v15-review/captures/supply-final-review-actual.png) | Fork + controlled state |
| 39 | Supply / pending | [View](../design-v15-review/captures/supply-transaction-pending.png) | Fork + controlled state |
| 40 | Supply / success | [View](../design-v14-review/live-desktop/supply-confirmed.png) | Fork |
| 41 | Supply / error | [View](../design-v15-review/captures/supply-error.png) | Fork + controlled state |
| 42 | Supply / rejected | [View](../design-v15-review/captures/supply-rejected.png) | Fork + controlled state |
| 43 | Withdraw / empty | [View](../design-v14-review/live-desktop/withdraw.png) | Fork |
| 44 | Withdraw / default | [View](../design-v14-review/live-desktop/withdraw-amount.png) | Fork |
| 45 | Withdraw / review | [View](../design-v15-review/captures/withdraw-review.png) | Fork + controlled state |
| 46 | Withdraw / pending | [View](../design-v15-review/captures/withdraw-pending.png) | Fork + controlled state |
| 47 | Withdraw / success | [View](../design-v15-review/captures/withdraw-success.png) | Fork + controlled state |
| 48 | Withdraw / error | [View](../design-v15-review/captures/withdraw-error.png) | Fork + controlled state |
| 49 | Withdraw / rejected | [View](../design-v15-review/captures/withdraw-rejected.png) | Fork + controlled state |
| 50 | Borrow / empty | [View](../design-v14-review/live-desktop/borrow.png) | Fork |
| 51 | Borrow / default | [View](../design-v14-review/live-desktop/borrow-amount.png) | Fork |
| 52 | Borrow / review | [View](../design-v15-review/captures/borrow-review.png) | Fork + controlled state |
| 53 | Borrow / pending | [View](../design-v15-review/captures/borrow-pending.png) | Fork + controlled state |
| 54 | Borrow / success | [View](../design-v15-review/captures/borrow-success.png) | Fork + controlled state |
| 55 | Borrow / error | [View](../design-v15-review/captures/borrow-error.png) | Fork + controlled state |
| 56 | Borrow / rejected | [View](../design-v15-review/captures/borrow-rejected.png) | Fork + controlled state |
| 57 | Repay / empty | [View](../design-v14-review/live-desktop/repay.png) | Fork |
| 58 | Repay / default | [View](../design-v14-review/live-desktop/repay-amount.png) | Fork |
| 59 | Repay / source | [View](../design-v14-review/live-desktop/repay-source-menu.png) | Fork + controlled state |
| 60 | Repay / review | [View](../design-v15-review/captures/repay-review.png) | Fork + controlled state |
| 61 | Repay / approval | [View](../design-v15-review/captures/repay-approval-actual.png) | Fork + controlled state |
| 62 | Repay / approval-pending | [View](../design-v15-review/captures/repay-approval-pending.png) | Fork + controlled state |
| 63 | Repay / final-review | [View](../design-v15-review/captures/repay-final-review-actual.png) | Fork + controlled state |
| 64 | Repay / pending | [View](../design-v15-review/captures/repay-transaction-pending.png) | Fork + controlled state |
| 65 | Repay / success | [View](../design-v15-review/captures/repay-success.png) | Fork + controlled state |
| 66 | Repay / error | [View](../design-v15-review/captures/repay-error.png) | Fork + controlled state |
| 67 | Repay / rejected | [View](../design-v15-review/captures/repay-rejected.png) | Fork + controlled state |
| 68 | Collateral / default | [View](../design-v15-review/captures/collateral-unsafe.png) | Fork + controlled state |
| 69 | Collateral / enable | [View](../design-v15-review/captures/collateral-enable.png) | Fork + controlled state |
| 70 | Collateral / pending | [View](../design-v15-review/captures/collateral-pending.png) | Fork + controlled state |
| 71 | Collateral / success | [View](../design-v15-review/captures/collateral-success.png) | Fork + controlled state |
| 72 | Collateral / error | [View](../design-v15-review/captures/collateral-error.png) | Fork + controlled state |
| 73 | E-Mode / default | [View](../design-v14-review/live-desktop/emode.png) | Fork |
| 74 | E-Mode / incompatible | [View](../design-v15-review/captures/emode-incompatible.png) | Fork + simulated bitmap |
| 75 | E-Mode / pending | [View](../design-v15-review/captures/emode-pending.png) | Fork + controlled state |
| 76 | E-Mode / success | [View](../design-v15-review/captures/emode-success.png) | Fork + controlled state |
| 77 | E-Mode / error | [View](../design-v15-review/captures/emode-error.png) | Fork + controlled state |
| 78 | Liquidation / default | [View](../design-v15-review/captures/liquidation-default.png) | Fork + controlled state |
| 79 | Liquidation / review | [View](../design-v15-review/captures/liquidation-review.png) | Fork + controlled state |
| 80 | Liquidation / approval | [View](../design-v15-review/captures/liquidation-approval.png) | Fork + controlled state |
| 81 | Liquidation / final-review | [View](../design-v15-review/captures/liquidation-final-review.png) | Fork + controlled state |
| 82 | Liquidation / changed | [View](../design-v15-review/captures/liquidation-changed.png) | Fork + controlled state |
| 83 | Liquidation / pending | [View](../design-v15-review/captures/liquidation-pending.png) | Fork + controlled state |
| 84 | Liquidation / success | [View](../design-v15-review/captures/liquidation-success.png) | Fork + controlled state |
| 85 | Liquidation / error | [View](../design-v15-review/captures/liquidation-error.png) | Fork + controlled state |
| 86 | Add to wallet / default | [View](../design-v15-review/captures/add-to-wallet.png) | Fork + controlled state |
