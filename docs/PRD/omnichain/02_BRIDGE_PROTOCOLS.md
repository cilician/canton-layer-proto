# Bridge Protocols — Technical Specification

## Overview

Canton Layer integrates with existing bridge infrastructure rather than building proprietary bridges. This reduces attack surface and leverages battle-tested security.

## Active Bridges

### Temple Bridge
- **Assets:** USDC, SBC
- **Chains:** Ethereum, Base, BNB Chain → Canton
- **Mechanism:** Lock-and-mint with centralized relayer
- **Status:** Production

### Gravity Bridge
- **Assets:** WETH, USDT, wstETH
- **Chains:** Ethereum → Canton (via Cosmos/Gravity)
- **Mechanism:** Validator set multisig with slashing
- **Status:** Production

### IBC Protocol
- **Assets:** ATOM, OSMO, staked assets
- **Chains:** Any IBC-enabled chain ↔ Canton
- **Mechanism:** Light client verification, trustless
- **Status:** Production

## Planned Bridges

### LayerZero V2
- **Purpose:** Universal cross-chain messaging
- **Chains:** 50+ supported chains
- **Mechanism:** Decentralized Verifier Networks (DVNs)
- **Use case:** Generic message passing, not just token transfers
- **Canton integration:** Deploy LayerZero Endpoint on Canton, implement OApp

### Wormhole
- **Purpose:** Solana ↔ Canton bridge
- **Chains:** Solana (primary), 20+ others
- **Mechanism:** Guardian Network (19 validators)
- **Use case:** SPL token bridging, NFT transfers
- **Canton integration:** Verify Wormhole VAAs in DAML contracts

## Relayer Architecture

```
┌──────────────────────────────────────────┐
│             Canton Relayer               │
│                                          │
│  ┌────────────┐  ┌────────────────────┐  │
│  │ Event      │  │ Message Queue      │  │
│  │ Monitor    │──│ (priority-based)   │  │
│  └────────────┘  └────────────────────┘  │
│         │                   │            │
│  ┌──────┴──────┐  ┌────────┴─────────┐  │
│  │ Proof       │  │ Transaction      │  │
│  │ Generator   │  │ Submitter        │  │
│  └─────────────┘  └──────────────────┘  │
└──────────────────────────────────────────┘
```

### Relayer Responsibilities
1. Monitor all connected chains for cross-chain events
2. Filter and validate relevant events
3. Generate cryptographic proofs
4. Submit transactions to target chain
5. Handle retries, timeouts, and error recovery

### Security Considerations
- Relayer cannot forge transactions (proof-based)
- Liveness failure = delayed delivery, not lost funds
- Multiple relayers for redundancy
- Watchdog service monitors relayer health

## Asset Mapping

Canton assets map to external chain representations:

```
Canton Asset ID ←→ ERC-20 (Ethereum)
Canton Asset ID ←→ IBC Denom (Cosmos)
Canton Asset ID ←→ SPL Token (Solana)
Canton Asset ID ←→ XCM MultiAsset (Polkadot)
```

Registry contract on Canton maintains canonical mappings with:
- Origin chain + contract address
- Decimal normalization
- Metadata (name, symbol, URI)
- Bridge route preferences
