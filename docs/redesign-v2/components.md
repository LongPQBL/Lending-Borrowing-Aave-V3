# DeFi component research

## Wallet connection

| Candidate | What it provides | Fit and limitation for this app |
| --- | --- | --- |
| [EIP-6963 provider discovery](https://eips.ethereum.org/EIPS/eip-6963) | Discover and select multiple injected EIP-1193 browser wallets. | Fits plain JavaScript; requires real provider-selection logic, lifecycle handling and tests. Provider-announced names are self-attested and must not be treated as verification. |
| [RainbowKit](https://rainbowkit.com/en-US/docs/installation) | Wallet picker, account display and network switching on React/wagmi. | Mature component pattern, but current project is plain JS and does not have React/wagmi. Its WalletConnect integration requires a project ID; do not represent it as working until configured and tested. |
| [WalletConnect integrations](https://docs.walletconnect.com/apps) | Mobile/QR connections and app integration choices. | Additional integration and configuration; the existing browser-wallet flow is not itself WalletConnect. |
| [Aave interface](https://github.com/aave/interface) | Reference for the market picker, wallet and transaction interaction patterns. | A reference, not a drop-in library for this app. Preserve attribution and distinguish this independent demo from the official app. |

## Proposed component set

- Global header: Aave V3 identification, compact demo badge, navigation, Base Sepolia picker, faucet, connected/disconnected account button.
- Wallet dialog: actual discovered browser providers when implemented; connection pending, rejected, no-provider, wrong-network and account states. Do not fabricate wallet options.
- Dashboard: compact metrics, borrowing-power scale, four tables sharing column widths and row actions. Numbers use tabular figures and amount/USD pairs; use `—` when wallet-dependent data is unavailable.
- Transaction dialog: shared amount field, balance, Max, current → estimated risk, network fee, approve/review/confirm/pending/success/error. Exact content varies with supply, borrow, withdraw, repay or liquidation.
- Collateral and E-Mode dialogs: entire-balance status, eligible assets, current-to-estimated health factor and reasons a choice is unavailable.
- Shared state components: accessible info tooltip, empty/error/loading table, asset identity, network picker, status badge and transaction explorer link.

No package is installed solely for visual appearance. The implementation decision follows the reviewed design and must be verified against the actual wallet provider and local-fork transaction tests.
