# Design decision record

- Product: Independent Aave V3 Base Sepolia lending demo; wallet user manages a position, a liquidator reviews at-risk accounts.
- Core loop: connect, inspect balances and risk, choose an action, review amount/fee/health factor, confirm, inspect result.
- Entities: reserves, wallet, supplied positions, debts, collateral categories, transactions, liquidation candidates.
- Pattern: compact financial entity lists and transaction dialogs, not marketing cards. Dominant: position / relevant table; secondary: risk, rates, liquidity; contextual: transaction state.
- Primary actions: supply, withdraw, borrow, repay, change collateral/E-Mode, request demo tokens, liquidate.
- Density: compact. Intensity 1. Motion 1. Light surfaces and restrained blue accent, semantic risk colors.
- Existing stack: static HTML and CSS, Playwright present in ui; project icons copied from existing assets; no new framework or package.
- Responsive: desktop-first; two-column account sections on desktop, with compact cells at narrower desktop widths. Mobile layouts are provisional and have not been reviewed in this deliverable.
- Data: illustrative only, explicitly labeled in review and prototype. 2 dETH at $2,000 and 1,000 dUSD at $1 = $5,000 supplied; 1,000 dUSD borrowed = $4,000 net. Default max LTV 75%, threshold 80%, available $2,750, health factor 4.00. dETH/dUSD are underlying demo assets; aTokens represent supplied balances.
- Assumptions: Connected browser-wallet flow only; wallet provider identity inferred only when supported. Testnet assets and price feed have no real monetary value; no external product falsely claimed available.
- Proposed states are illustrations, not implemented transactions. Categories with unsupported debt are hypothetical where labeled.

## Asset attribution

- Aave logo: [Aave DAO brand kit, Logo-dark.svg](https://github.com/aave-dao/aave-brand-kit/blob/main/Logo/Logo-dark.svg).
- Base network mark: [Aave interface, base.svg](https://github.com/aave/interface/blob/main/public/icons/networks/base.svg).
- MetaMask fox: [MetaMask extension, metamask-fox.svg](https://github.com/MetaMask/metamask-extension/blob/main/app/images/logo/metamask-fox.svg).
- Coinbase Wallet: [Aave interface, coinbase.svg](https://github.com/aave/interface/blob/main/public/icons/wallets/coinbase.svg).
- dE and dU badges are original placeholders for the deployed demo tokens and are not real ETH or USDC logos.
- MetaMask/Coinbase discovery is a design concept based on EIP-6963 and is not implemented; the separately shown Browser wallet state reflects the actual integration.
