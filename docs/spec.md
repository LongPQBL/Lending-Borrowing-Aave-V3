# Aave V3 lending demo — product and UI specification

## Purpose
Build an English-language lending and borrowing demo using a separately deployed Aave V3 market on Base Sepolia (chain ID 84532). The demo includes supply, withdrawal, borrowing, repayment, collateral, E-Mode, liquidations and a faucet. It is independent of the official Aave markets. Demo assets are freely mintable and their oracle prices are controlled by an administrator. They have no monetary value.

## Design direction
Use Taste Skill to design a responsive financial application. Preserve a clear hierarchy, legible numbers, token and network identity, and accessible controls. Show real on-chain data distinctly from estimates and mock data. Explain terminology on hover, keyboard focus and touch. Design and photograph the dashboard and all important modal states at desktop and mobile sizes for review. The descriptions below describe behavior, not a fixed visual layout.

## Navigation and wallet
Dashboard, Markets, Liquidations and Activity are available in navigation. A faucet button appears on testnet. The network button opens an anchored menu grouped into mainnet and testnet; list only configured networks. Connect wallet presents supported providers, pending, rejected and error states. The connected wallet menu shows an abbreviated address, copy, explorer and disconnect actions. Wrong-network transactions request a network switch.

## Dashboard
Show net worth, total supplied, total borrowed, available borrowing power, health factor and E-Mode. Visualize current LTV, weighted max LTV and liquidation threshold on one common scale. Show health factor separately; display an em dash without debt. Risk warnings include explanatory text and actions.

Four tables: Your supplies (asset, amount, supply APY, collateral, supply/withdraw/details); Your borrows (asset, amount, borrow APY, repay/borrow/details); Assets to supply (asset, wallet balance, APY, collateral eligibility and actions); Assets to borrow (asset, available amount, borrow APY, liquidity and actions). Show token icons, names and symbols. Sort appropriate numeric columns and expose equivalent controls on mobile.

## Transaction dialogs
Desktop dialogs are centered; mobile layouts fit the screen. Display amount, USD estimate, balance, Max, fee estimate, validation and applicable current-to-projected risk information. Use exact integer arithmetic. Approve only when required, then request wallet signature, track pending status, receipt, success and failure. Closing a pending dialog must not lose transaction tracking. Account/network changes invalidate stale previews.

- Supply: show Default and applicable E-Mode collateral options, active state, LTV, liquidation penalty, eligible borrow assets and incompatibility explanations. Collateralization is a status, not a toggle in the supply dialog. E-Mode changes may be separate transactions.
- Withdraw: estimate limits from position and liquidity; explain impact to health factor.
- Borrow: show available amount, rate, position impact, incompatible E-Mode and other blocking reasons.
- Repay: choose wallet underlying or corresponding aToken from the token control, when supported; show debt and collateral impact and handle full repayment with accrued interest.
- Collateral: a toggle changes the entire supplied reserve balance; show effects and require confirmation.
- E-Mode: select Default or a category, show eligible collateral/borrow assets, parameters, incompatibilities and position-wide impact before signing.

## Markets and asset details
Markets supports search, filtering, sorting, supply, borrow and asset details. Asset details identifies token and network, links to the correct contracts, provides an Add to wallet menu for underlying and aToken, and displays market statistics, risk parameters, collateral options and the connected user's position. Historical charts require an actual source and explicit demo labeling for mock data.

## Faucet, liquidations and activity
The navbar faucet opens a dialog with test tokens, balances, amounts, request and result states. A native gas faucet is shown only if one is available.

Liquidations includes an eligible position list from an indexer or a clearly bounded demo candidate list, filtering, position details, debt and collateral selection, estimated gross/fee/net collateral, Max, optional aToken receipt, approve, wallet confirmation and a fresh eligibility check. Pool itself does not enumerate all borrowers; discovery must handle restarts and chain reorganization.

Activity lists transactions for the connected account, with filters, sort, details, explorer links and on-chain receipt status. Distinguish locally stored wallet rejections from on-chain transactions.

## Acceptance
Exercise wallet connection and network changes, faucet, supply, collateral toggle, borrow, repay including aToken where available, withdraw, E-Mode, liquidation, stale data, wallet rejection and error states. Include deterministic separate test actors and a controllable oracle for liquidation. Verify actual receipts and record deployment addresses. Have an independent reviewer assess implementation and security-sensitive flows. No private keys in Git.
