# Logic audit — 2026-12-03

The market is a testnet demo. This document records current evidence and outstanding work; passing tests do not imply parity with Aave's public application.

## Verified

- Base Sepolia pool and two demo assets exist; deployment addresses are in `deployments/base-sepolia.json`.
- Browser smoke tests cover navigation, wallet rejection and network switch. Foundry covers faucet minting and oracle ownership.
- Browser-driven testnet transactions cover faucet, supply, collateral toggle, E-Mode, borrow, aToken repay and withdraw; liquidation uses distinct borrowers and liquidators and restores the oracle.
- Flow controls restore the original state of their own captured controls, and a wallet request is rejected if its original dialog is detached or chain is wrong.
- Borrow estimates apply account capacity, reserve cap, liquidity, reserve status and E-Mode eligibility. Liquidation requires a fresh click after approval; the UI integration test verified both transactions on Base Sepolia.

## Still open

- Add regression coverage for an account or chain change during every type of write and for closing/reopening liquidation while approval is pending.
- Review fee estimates and wallet/network changes under slow RPC and error conditions across all transaction types; transaction review now uses an L1 + L2 estimate where available.
- Report remaining debt after max repayment, and distinguish rejected requests from chain events. Locally pending receipts are reconciled on startup and in Activity; identical action types are blocked while a previous submission remains pending.
- Validate liquidation discovery after chain reorganizations; the demo currently rescans a bounded confirmed range and labels discovery as incomplete.
- Complete risk previews, price and user-position details, transaction-state handling and unavailable-reason display per `spec.md`, and cover error, stale-data and edge scenarios.
- Visual work is not complete: the present UI is only a test harness. `screen-state-inventory.md` enumerates required design states. No visual review artifact has yet been produced.
