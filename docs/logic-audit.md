# Logic audit — 2026-12-03

The market is a testnet demo. This document records current evidence and outstanding work; passing tests do not imply parity with Aave's public application.

## Verified

- Base Sepolia pool and two demo assets exist; deployment addresses are in `deployments/base-sepolia.json`.
- Browser smoke tests cover navigation, wallet rejection and network switch. Foundry covers faucet minting and oracle ownership.
- Browser-driven testnet transactions cover faucet, supply, collateral toggle, E-Mode, borrow, aToken repay and withdraw; liquidation uses distinct borrowers and liquidators and restores the oracle.
- Flow controls restore the original state of their own captured controls, and a wallet request is rejected if its original dialog is detached or chain is wrong.
- Borrow estimates apply account capacity, reserve cap, liquidity, reserve status and E-Mode eligibility. Liquidation requires a fresh click after approval; the UI integration test verified both transactions on Base Sepolia. A later local fork suite exercised pending transaction protection across two tabs, storage failures, rejected wallet requests and the lending/liquidation journeys without spending real test ETH.

## Still open

- Add regression coverage for an account or chain change during every type of write. Closing and reopening liquidation while approval is pending is covered on a local fork.
- Review fee estimates and wallet/network changes under slow RPC and error conditions across all transaction types; transaction review now uses an L1 + L2 estimate where available. Fork tests cover account/network change in the shared write path. Replacement receipts with a different hash are treated as unresolved, including legitimate repricing; the user must inspect and explicitly clear an unresolved request. Fork coverage includes a cancellation replacement, but not repricing or replacement after reload.
- Verify the remaining-debt display against stale and partial repayment cases. Rejected wallet requests are recorded as local activity; pending receipts are reconciled on startup and in Activity, and previous unresolved actions are blocked pending acknowledgement.
- Validate liquidation discovery after chain reorganizations; the demo currently rescans a bounded confirmed range and labels discovery as incomplete.
- Complete risk previews, price and user-position details, transaction-state handling and unavailable-reason display per `spec.md`, and cover error, stale-data and edge scenarios.
- Visual work is not complete: the present UI remains a test harness. The proposed design is in `design-review.html` with embedded screenshots and an appendix listing Taste Skill gate findings. The gate reported 40 open findings on an earlier snapshot; later edits were not checked by that gate. The mockup has not replaced the running interface.

## Design integration branch

An isolated branch applies the review direction to the running interface without replacing the published UI. Browser tests cover the new desktop and mobile layout; the full fork suite covers the existing transaction flows with the new theme. The design report remains a proposal, and the earlier Taste Skill gate findings remain open; the branch is not a claim of completed design review or Aave feature parity.
