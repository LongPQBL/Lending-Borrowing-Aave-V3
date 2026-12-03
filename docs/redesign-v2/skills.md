# Design workflow and skills

1. **Dashboard Design** (`.agents/skills/dashboard-design/SKILL.md`), installed locally from [mridulthareja/dashboard-skill](https://github.com/mridulthareja/dashboard-skill): use its compact financial-dashboard rules for page hierarchy, tables, layout, states, consistency and screenshot QA. This is a third-party skill, not an Aave-specific source of protocol truth.
2. **Ethereum dApp UX reference**: [EthSkills Frontend UX](https://ethskills.com/frontend-ux/SKILL.md) describes wallet/network/approval/action ordering, fiat values and pending states. This is a reference for review, not a substitute for verifying the deployed contract or wallet implementation. It is not installed as a separate skill.
3. **Protocol and interaction references**: official Aave documentation and interface source, WalletConnect and RainbowKit docs, EIP-6963, Compound and Morpho sources listed in `components.md` and `brief.md`.
4. **Image generation** can explore a style, but generated concepts are not authoritative for token symbols, amounts, rates or protocol functionality. The review set is made from deterministic UI prototypes so text and alignment can be checked.
5. **Verification**: inspect images at multiple widths and test actual browser interactions and local-fork transactions after integration. A skill cannot guarantee visual quality or protocol safety by itself.

Taste Skill is not used as a design gate for the new dashboard. Historical `docs/design-review.html` is kept as a prior draft, not as the new design.
