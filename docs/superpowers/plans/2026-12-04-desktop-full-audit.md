# Desktop DeFi UI Full Audit Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Manually review every desktop page and numbered UI state, exercise every visible control, fix verified defects, and publish an evidence-based test report.

**Architecture:** Use the deployed Pages site for public read-only flows and screenshots. Use local Playwright with controlled wallet/RPC fixtures for connection, error and pending states; use Base Sepolia for signed transaction paths. Map each of the 86 inventory entries to observed evidence and keep simulated conditions explicit.

**Tech Stack:** Vite, Playwright, viem, Base Sepolia, GitHub Pages.

**Spec:** `docs/desktop-86-inventory.json`, `docs/desktop-86-audit.md`, and user review comments in this conversation.

## Global Constraints

- Desktop first, dark Slate DeFi style, English UI.
- Preserve the 86 numbered states and avoid presenting controlled captures as real-wallet transactions.
- No unnecessary labels, misaligned columns, hidden buttons or unverified success claims.
- Restore the demo oracle after any liquidation test.

## Review Focus

- Wallet extension absent, rejected, delayed or on the wrong network: the UI must explain the condition and remain usable.
- Stale balances, prices or allowances between review and confirmation: the UI must refresh or block unsafe submission.
- Pending and failed transactions: the UI must avoid duplicate submissions and preserve recovery information.
- Narrow or long numeric values: table columns and modal labels must remain aligned and readable at desktop widths.
- A broken RPC: show a retry action, not a false empty state.

---

### Task 1: Public page and visual audit

**Files:** `docs/desktop-86-audit.md`, `design-v15-review/manifest.json`, `ui/src/slate.css`, `ui/src/main.js` if defects are found.

- [x] Open the deployed Dashboard, Markets, asset details, Liquidations, Activity and Faucet at desktop width.
- [x] Inspect typography, columns, contrast, icons, labels, charts, empty/loading/error states, and every visible navigation control.
- [x] Compare each matching state against the numbered gallery and record pass/fail plus screenshot evidence.
- [x] Fix verified visual defects and rerun the affected UI check.

### Task 2: Modal and control audit

**Files:** `ui/src/main.js`, `ui/src/amount-field.js`, `ui/src/slate.css`, `ui/test/*` as needed.

- [x] Open Connect wallet, network selector, Faucet, Supply, Withdraw, Borrow, Repay, Collateral, E-Mode, Liquidation and Add to wallet.
- [x] Exercise amount inputs, Max, token/source selector, sort, tooltips, disabled actions, close/back, review/confirm and error paths.
- [x] Check every numbered modal state with a wallet fixture or fork; mark controlled conditions in the report.
- [x] Add a regression check and fix each reproducible failure.

### Task 3: Transaction and release verification

**Files:** `ui/test/transactions.mjs`, `ui/test/liquidation.mjs`, `.github/workflows/deploy-pages.yml`, review report.

- [x] Run `npm test`, `npm run test:ui-extra`, `npm run build` and relevant fork tests.
- [x] Run signed Base Sepolia Faucet, Supply, Borrow, Repay, Withdraw, E-Mode, Collateral and Liquidation paths; verify receipts and oracle restoration.
- [x] Publish a state-by-state audit with pass, controlled, blocked and defect counts.
- [ ] Commit, push, wait for Pages CI, and smoke test the public URL plus all 86 image references.
