# DeFi product design brief

- Product: independent Aave V3 lending demo on Base Sepolia, English UI.
- User and job: a wallet holder supplies, borrows, manages collateral, repays and monitors risk; a liquidator reviews and executes eligible positions.
- Core loop: connect → inspect balances and risk → choose an action → review transaction and fee → confirm → see result and updated position.
- Entities: network, reserve, wallet, supply position, debt position, transaction, liquidatable account.
- Primary actions: connect, supply, withdraw, borrow, repay, manage collateral/E-Mode, request demo assets, liquidate.
- Critical metrics: balance and fiat value, APY, available amount, liquidity, LTV, liquidation threshold, health factor, estimated fee.
- Density: compact; visual intensity 1; motion 1 (state transitions only).
- Mode: light; accent: restrained blue; status colors only when meaningful.
- Stack: Vite, plain JavaScript, CSS and viem; existing routing and transactions remain authoritative.
- Identity and data: Aave V3 branding, visible demo identification; dETH/dUSD are underlying test tokens and corresponding aTokens are distinct. Mock figures must be labeled illustrative.
- User decisions: no redundant page introductions or explanatory footer; data one measure per column, amount and USD paired within that measure; actions aligned with rows; sort indicators before sortable headers with the left edge of each indicator aligned to the data below; use the Aave desktop arrangement (supplied positions above supplyable assets on the left, borrowed positions above borrowable assets on the right); Base network icon and compact chevron; all product copy in English.

## Work plan

1. Audit existing screen/state inventory and screenshot current pages. Extract interaction patterns from official Aave, Compound, Morpho and wallet connector documentation. Do not copy their proprietary visual layout wholesale.
2. Build one design system and reusable desktop/mobile views covering Dashboard, Markets, asset detail, Activity, Liquidations, wallet connect/account/network, Faucet, Supply, Borrow, Repay, Withdraw, Collateral, E-Mode and liquidation. Each view includes loading, empty, disabled, error and pending states where relevant.
3. Produce reviewable images for all unique page/modal states with realistic, internally consistent illustrative values and genuine third-party token/network marks. Group shared component variants without hiding states.
4. Review every image for grid alignment, overflow, readability, unnecessary copy, correct financial semantics, responsive layout and focus/touch behavior. Keep source and index so the review can be repeated.
5. Only after the review artifact is ready, integrate the design with existing transaction logic and rerun UI, wallet-change, fork and on-chain-safe checks. Clearly disclose any incomplete connector or unsupported wallet instead of drawing it as functional.

## Wallet component references

- [RainbowKit installation and ConnectButton](https://rainbowkit.com/en-US/docs/installation): mature React/wagmi wallet UX; this project is currently plain JavaScript, so importing it requires a deliberate stack decision, not a static mock presented as supported functionality.
- [WalletConnect application documentation](https://docs.walletconnect.com/apps): connector options and integration requirements.
- [Aave interface repository](https://github.com/aave/interface): open reference for lending layout and market-selection controls; preserve attribution and brand usage terms.
- [Aave collateral guidance](https://www.aave.com/help/supplying/toggle-collateral-status): collateral status and health-factor consequences.
- [Morpho market documentation](https://docs.morpho.org/get-started/resources/apps/market/): pair, network, price oracle and liquidity context; do not import its different protocol mechanics.

## Output distinction

The design review images are proposals, not evidence of completed functionality. A prototype must not claim WalletConnect, Coinbase Wallet, MetaMask-specific selection, a live transaction, or a different token symbol unless the actual integration supports it.
