# Implementation plan

1. Deploy a clean Aave V3 Origin market on Base Sepolia, configure test assets, oracle, reserves, E-Mode and liquidity. Record verified addresses and receipts; do not commit secrets.
2. Implement and visually review a responsive English interface using Taste Skill and the product specification.
3. Connect wallet, market and account data, transaction previews, supply, withdrawal, borrowing, repayment, collateral and E-Mode.
4. Add faucet, asset details, activity and liquidation discovery and execution.
5. Exercise all user journeys in the browser with separate funded test actors and on-chain receipts. Cover wallet rejection, wrong chain, stale data and edge cases.
6. Review implementation independently, fix important findings, repeat relevant checks and record remaining limitations. Publish only after the interface and required functionality are verified.

## Review considerations

- `DefaultMarketInput` alone does not configure reserves, assets, oracle, liquidity or faucet.
- Liquidations require an indexer or a clearly bounded candidate set, a controlled test oracle and distinct borrower/liquidator actors.
- `repayWithATokens` changes both debt and collateral; the post-transaction health factor may limit repayment.
- Liquidation fees affect the net collateral received. Show gross bonus, protocol fee and net amount when calculated.
- Changing E-Mode in a supply flow can require a separate transaction and may remain active if a subsequent transaction fails.
- Invalidate previews on wallet account and network changes and track submitted transactions after dialogs close.
- Simulate transactions and estimate Base L1 data fees as well as L2 execution costs. Reserve gas for test actors.
