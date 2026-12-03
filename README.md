# Lending and Borrowing — Aave V3 demo

A testnet-only lending market and interface built on Aave V3 Origin for Base Sepolia. This is an independent demo, not an official Aave market. Demo token prices are set by the deployer and both assets can be minted freely; they have no monetary value.

## Base Sepolia deployment

Contract addresses are in [deployments/base-sepolia.json](deployments/base-sepolia.json). The market contains dETH and dUSD, each with a faucet. Wallet transactions require Base Sepolia ETH for gas.

## Run the UI

```sh
cd ui
npm ci
npm run dev
```

Open the local URL shown by Vite and connect a wallet configured for Base Sepolia. Market data is public. A browser wallet is required for transactions. The interface is under active development: consult the [implementation plan](docs/implementation-plan.md) and test results before relying on a feature.

## Contract source and checks

The testnet asset and deployment sources are in `contracts/`. They are intended to be staged under the scripts directory of the pinned Aave Origin checkout described in `contracts/README.md`. Deployment source uses test-only mutable price feeds and an unrestricted faucet: never use these contracts with real value.

The UI smoke test uses local Chrome and a running development server: `node test/browser.mjs` from `ui/`. `test/transactions.mjs` sends real testnet transactions and requires a local funded deployer wallet. Never place a wallet private key in the repository. The tests may incur Base Sepolia gas fees.

### Reproduce the protocol checkout

Run `./scripts/setup-protocol.sh` to prepare the pinned Aave V3 Origin checkout and stage the demo scripts. It refuses to overwrite differing script files. Run `forge test --match-path tests/DemoAssets.t.sol` in `protocol/` to check the faucet token and oracle access control.

### Browser transaction tests

Start the UI first. `node test/transactions.mjs` creates a temporary funded test actor and runs wallet, faucet, supply, collateral, E-Mode, borrow, repay and withdraw through the UI. `node test/liquidation.mjs` creates a separate borrower and liquidator, temporarily changes the demo oracle price and restores it in a `finally` block. Both tests send on-chain transactions and consume test ETH. Set `DEMO_WALLET_FILE` to a local test wallet JSON path and optionally `BASE_SEPOLIA_RPC` or `CHROME_PATH` for the test environment. Never run the oracle-changing test on a shared production market.

### Deployment

The UI deploys from `main` to GitHub Pages via `.github/workflows/deploy-pages.yml` after Pages is enabled for the repository. Because this is a public repository, the hosted testnet UI is public. It connects only to the Base Sepolia demo market; demo tokens have no monetary value.
