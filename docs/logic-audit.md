# Logic audit — 2026-12-03

The market is a testnet demo. This document records current evidence and outstanding work; passing tests do not imply parity with Aave's public application.

## Verified

- Base Sepolia pool and two demo assets exist; deployment addresses are in `deployments/base-sepolia.json`.
- Browser smoke tests cover navigation, wallet rejection and network switch. Foundry covers faucet minting and oracle ownership.
- Browser-driven testnet transactions cover faucet, supply, collateral toggle, E-Mode, borrow, aToken repay and withdraw; liquidation uses distinct borrowers and liquidators and restores the oracle.
- Flow controls restore the original state of their own captured controls, and a wallet request is rejected if its original dialog is detached or chain is wrong.
- Borrow estimates apply account capacity, reserve cap, liquidity, reserve status and E-Mode eligibility. Liquidation requires a fresh click after approval; the UI integration test verified both transactions on Base Sepolia. A later local fork suite exercised pending transaction protection across two tabs, storage failures, rejected wallet requests and the lending/liquidation journeys without spending real test ETH.

## Still open

- Local fork tests cover account or network changes during faucet, supply, borrow, repay, withdraw, collateral, E-Mode and liquidation reviews; closing and reopening liquidation while approval is pending is covered too. These tests do not model every wallet implementation.
- Review fee estimates and wallet/network changes under slow RPC and error conditions across all transaction types; transaction review now uses an L1 + L2 estimate where available. Fork tests cover account/network change in the shared write path. Replacement receipts with a different hash are treated as unresolved, including legitimate repricing; the user must inspect and explicitly clear an unresolved request. Fork coverage includes a cancellation replacement, but not repricing or replacement after reload.
- Remaining debt after repayment is read at the confirmed receipt block. Partial repayment and full aToken repayment have fork UI coverage; if the read fails, the display says it is unavailable instead of reusing an old balance. Rejected wallet requests are local activity, while unresolved requests require acknowledgement.
- Liquidation discovery compares the confirmed block hash on the state and log RPCs before and after scanning; tests cover provider disagreement and a changing anchor. This reduces mixed-chain results but does not make the bounded, 12-confirmation candidate scan complete or prevent later reorganizations.
- Borrow unavailable reasons now cover connection, reserve status, category compatibility, missing price/liquidity, cap and borrowing power; an above-limit amount no longer shows a health-factor prediction. Continue checking all risk previews and transaction states against `spec.md`, particularly stale-data and edge scenarios.
- Visual work is not complete: the present UI remains a test harness. The proposed design is in `design-review.html` with embedded screenshots and an appendix listing Taste Skill gate findings. The gate reported 40 open findings on an earlier snapshot; later edits were not checked by that gate. The mockup has not replaced the running interface.

## Design integration branch

An isolated branch applies the review direction to the running interface without replacing the published UI. Browser tests cover the new desktop and mobile layout; the full fork suite covers the existing transaction flows with the new theme. The design report remains a proposal, and the earlier Taste Skill gate findings remain open; the branch is not a claim of completed design review or Aave feature parity.

- Design review update: the embedded mockups have revised contrast, button styles and header alignment. All 101 illustrated states pass an independent 320px overflow check, and statistical labels meet 4.5:1 against white. The Taste gate remains OPEN at its third round, and the independent check is not a gate pass.

- Activity now keeps local records visible when event history fails, scopes them to the connected account, normalizes action filters and preserves the filter and order across other-tab updates. E-Mode shows eligible demo assets and current-to-estimated health factor. An isolated fork test checks two collateral assets, mixed category eligibility, incompatible debt, and category parameter labeling against on-chain outcomes.
