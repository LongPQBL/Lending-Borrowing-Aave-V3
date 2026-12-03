# Logic audit — 2026-12-03

The market is a testnet demo. This document records current evidence and outstanding work; passing tests do not imply parity with Aave's public application.

## Verified

- Base Sepolia pool and two demo assets exist; deployment addresses are in `deployments/base-sepolia.json`.
- Browser smoke tests cover navigation, wallet rejection and network switch. Foundry covers faucet minting and oracle ownership.
- Browser-driven testnet transactions cover faucet, supply, collateral toggle, E-Mode, borrow, aToken repay and withdraw; liquidation uses distinct borrowers and liquidators and restores the oracle.
- Flow controls now restore the original state of their own captured controls, and a wallet request is rejected if its original dialog is detached or chain is wrong.

## Still open

- Add regression coverage for an account or chain change during every type of write and for closing/reopening liquidation while approval is pending.
- Add explicit review and network-fee estimates for liquidation, collateral, E-Mode and faucet, including Base L1 data fees where determinable. Liquidation currently proceeds after approval without a separate review.
- Correct the Assets to borrow table to show the user's estimated borrowable amount, with market eligibility and E-Mode restrictions, in addition to pool liquidity.
- Reconcile locally pending transactions after reload, report actual receipt status and remaining debt after max repayment, and distinguish rejected requests from chain events.
- Bound liquidation candidate discovery and describe its coverage, freshness and reorganization handling; do not treat it as an exhaustive indexer.
- Complete risk previews, price and user-position details, transaction-state handling and unavailable-reason display per `spec.md`, and cover error, stale-data and edge scenarios.
- Visual work is not complete: the present UI is only a test harness. `screen-state-inventory.md` enumerates required design states. No visual review artifact has yet been produced.
