# Design decision record

- Product: Independent Aave V3 Base Sepolia lending demo; wallet user manages a position, a liquidator reviews at-risk accounts.
- Core loop: connect, inspect balances and risk, choose an action, review amount/fee/health factor, confirm, inspect result.
- Entities: reserves, wallet, supplied positions, debts, collateral categories, transactions, liquidation candidates.
- Pattern: compact financial entity lists and transaction dialogs, not marketing cards. Dominant: position / relevant table; secondary: risk, rates, liquidity; contextual: transaction state.
- Primary actions: supply, withdraw, borrow, repay, change collateral/E-Mode, request demo tokens, liquidate.
- Density: compact. Intensity 1. Motion 1. Light surfaces and restrained blue accent, semantic risk colors.
- Existing stack: static HTML and CSS, Playwright present in ui; project icons copied from existing assets; no new framework or package.
- Responsive: two-column account sections only when space permits; tables retain column labels and scroll within their section on mobile; dialogs fit viewport and scroll internally.
- Data: illustrative only, explicitly labeled in review and prototype. 2 dETH at $2,000 and 1,000 dUSD at $1 = $5,000 supplied; 1,000 dUSD borrowed = $4,000 net. Default max LTV 75%, threshold 80%, available $2,750, health factor 4.00. dETH/dUSD are underlying demo assets; aTokens represent supplied balances.
- Assumptions: Connected browser-wallet flow only; wallet provider identity inferred only when supported. Testnet assets and price feed have no real monetary value; no external product falsely claimed available.
- Proposed states are illustrations, not implemented transactions. Categories with unsupported debt are hypothetical where labeled.
