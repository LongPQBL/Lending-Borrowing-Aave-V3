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

The [86-state desktop review](design-v15-review/index.html) includes local-fork captures and controlled UI states. The gallery labels each image source; it does not represent 86 live-wallet transactions.

## Contract source and checks

The testnet asset and deployment sources are in `contracts/`. They are intended to be staged under the scripts directory of the pinned Aave Origin checkout described in `contracts/README.md`. Deployment source uses test-only mutable price feeds and an unrestricted faucet: never use these contracts with real value.

The UI smoke test uses local Chrome and a running development server: `node test/browser.mjs` from `ui/`. `test/transactions.mjs` sends real testnet transactions and requires a local funded deployer wallet. Never place a wallet private key in the repository. The tests may incur Base Sepolia gas fees.

### Reproduce the protocol checkout

Run `./scripts/setup-protocol.sh` to prepare the pinned Aave V3 Origin checkout and stage the demo scripts. It refuses to overwrite differing script files. Run `forge test --match-path tests/DemoAssets.t.sol` in `protocol/` to check the faucet token and oracle access control.

### Browser transaction tests

Start the UI first. `node test/transactions.mjs` creates a temporary funded test actor and runs wallet, faucet, supply, collateral, E-Mode, borrow, repay and withdraw through the UI. `node test/liquidation.mjs` creates a separate borrower and liquidator, temporarily changes the demo oracle price and restores it in a `finally` block. Both tests send on-chain transactions and consume test ETH. Set `DEMO_WALLET_FILE` to a local test wallet JSON path and optionally `BASE_SEPOLIA_RPC` or `CHROME_PATH` for the test environment. Never run the oracle-changing test on a shared production market.

### Deployment

The UI deploys from `main` to GitHub Pages via `.github/workflows/deploy-pages.yml` after Pages is enabled for the repository. Because this is a public repository, the hosted testnet UI is public. It connects only to the Base Sepolia demo market; demo tokens have no monetary value.


### Local fork checks

The browser suite can exercise the deployed market on a local Anvil fork without consuming Base Sepolia ETH. Start Anvil with `anvil --fork-url https://base-sepolia-rpc.publicnode.com --chain-id 84532 --port 18545 --allow-origin '*'`. Give the demo deployer a local fork balance using `anvil_setBalance` on that local RPC only. Start a separate Vite instance with `VITE_RPC_URL=http://127.0.0.1:18545 VITE_LOG_RPC_URL=http://127.0.0.1:18545 npm run dev -- --port 5175 --strictPort --bypass-lock` from `ui/`. Then run `BASE_SEPOLIA_RPC=http://127.0.0.1:18545 DEMO_UI_URL=http://127.0.0.1:5175/ DEMO_FORK_TEST=1 npm run test:fork` from `ui/`. The suite validates that fork endpoints are local. Results on a fork are not live testnet receipts. The liquidation test temporarily changes the fork oracle and restores it.

The visual design study is [docs/design-review.html](docs/design-review.html) and is also available at [the hosted review](https://longpqbl.github.io/Lending-Borrowing-Aave-V3/design-review.html). It is a self-contained review document with illustrative values and embedded screenshots, not the live application. `design/capture.mjs` rebuilds the document from `design/mockup.html` using a local Chrome installation.

The Base network icon in `ui/src/assets/base.png` is sourced from the [Trust Wallet assets repository](https://github.com/trustwallet/assets/tree/master/blockchains/base/info).
