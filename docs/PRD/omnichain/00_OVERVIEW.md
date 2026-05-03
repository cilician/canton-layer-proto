# OmniChain Integration Layer — PRD

## Purpose

Canton Layer acts as an institutional-grade cross-chain hub, routing liquidity and settlement across major blockchain ecosystems through a single compliant, privacy-preserving gateway on Canton Network.

## Problem Statement

Institutional portfolios span multiple blockchains (Ethereum, Solana, Cosmos, Polkadot, L2s), but no existing solution provides:
- **Unified access** to fragmented cross-chain liquidity
- **Built-in compliance** (KYC/AML, audit trail) for every cross-chain transaction
- **Privacy-preserving** settlement — counterparties see only what they need
- **Atomic finality** — no partial fills, no counterparty risk across chains

## Architecture

```
┌─────────────────────────────────────────────────┐
│              Canton Network (Hub)                │
│     Privacy · Compliance · Settlement Engine     │
├─────────┬──────────┬────────────┬───────────────┤
│   EVM   │  Cosmos  │ Substrate  │     SVM       │
│ Adapter │ Adapter  │  Adapter   │   Adapter     │
├─────────┼──────────┼────────────┼───────────────┤
│Ethereum │Cosmos Hub│ Polkadot   │   Solana      │
│Arbitrum │ Osmosis  │            │               │
│  Base   │          │            │               │
│Avalanche│          │            │               │
│BNB Chain│          │            │               │
└─────────┴──────────┴────────────┴───────────────┘
```

### Adapter Pattern

Each adapter implements a unified `ChainAdapter` trait:

```rust
pub trait ChainAdapter: Send + Sync {
    async fn submit_transaction(&self, tx: Transaction) -> Result<TxHash>;
    async fn query(&self, query: StateQuery) -> Result<StateResponse>;
    async fn subscribe_events(&self, filter: EventFilter) -> Result<EventStream>;
}
```

Adapter implementations:
- **EVM Adapter** — Alloy (successor to ethers-rs), JSON-RPC, Solidity ABIs
- **Cosmos Adapter** — IBC Protocol, Tendermint RPC
- **Substrate Adapter** — XCMP, Parachain messaging
- **SVM Adapter** — Wormhole integration, Solana RPC (planned)

### Bridge Protocols

| Protocol | Scope | Status |
|----------|-------|--------|
| Temple Bridge | USDC · Ethereum · Base · BNB → Canton | Active |
| Gravity Bridge | WETH · USDT · wstETH → Canton | Active |
| IBC Protocol | Cosmos ecosystem ↔ Canton | Active |
| LayerZero V2 | Universal cross-chain messaging | Planned |
| Wormhole | Solana ↔ Canton | Planned |

### Cross-Chain Message Envelope

```rust
pub struct CrossChainMessage {
    pub id: MessageId,
    pub source_chain: ChainId,
    pub target_chain: ChainId,
    pub message_type: MessageType,  // AssetTransfer, ContractCall, StateQuery, EventNotification
    pub payload: Vec<u8>,           // Chain-specific encoded data
    pub proof: CryptographicProof,
    pub metadata: MessageMetadata,  // timestamp, nonce, sender, recipient, timeout
}
```

### Security Model

- **Confirmation requirements** — configurable per chain
- **Trusted relayers** — whitelist of authorized bridge operators
- **Proof verification** — Merkle, ZK, multi-sig, light client proofs supported
- **Replay protection** — bloom filter + persistent nonce tracking

## Chains & Rationale

| Chain | TVL Rank | Adapter | Why |
|-------|----------|---------|-----|
| Ethereum | #1 | EVM | Largest institutional DeFi liquidity |
| Solana | #2 | SVM | Fastest-growing institutional adoption |
| Arbitrum | #3 L2 | EVM | Largest L2 by TVL, DeFi native |
| Base | Top 5 L2 | EVM | Coinbase-backed, institutional on-ramp |
| Avalanche | Top 10 | EVM | RWA focus (Spruce, Securitize) |
| BNB Chain | Top 5 | EVM | High volume, CeFi/DeFi bridge |
| Cosmos Hub | IBC | Cosmos | IBC interop standard |
| Osmosis | IBC | Cosmos | Largest Cosmos DEX |
| Polkadot | Substrate | Substrate | Enterprise parachain ecosystem |

## Rust SDK Crates (OmniChain)

| Crate | Description | Status |
|-------|-------------|--------|
| `canton-bridge` | Bridge adapter framework, message routing | Planned |
| `canton-router` | Cross-chain message routing, chain selection | Planned |

These 2 crates are part of the 8 new grant crates added to the existing 14-crate workspace (22 total).

## Integration with Existing Primitives

Cross-chain operations compose with existing DAML primitives:

- **OTC Trading** — cross-chain RFQ: quote on Ethereum, settle on Canton
- **Escrow** — lock assets on source chain, release on target chain
- **Settlement** — multi-chain atomic settlement with audit trail
- **Collateral** — cross-chain collateral posting and margin management
- **Treasury Bills** — tokenized T-Bills bridged from Ethereum RWA protocols

## References

- Architecture: `docs/architecture/02-omnichain-integration-patterns.md`
- SDK Design: `docs/sdk/08-sdk-architecture-design.md`
- SDK Brief: `docs/sdk/CANTON_OMNICHAIN_SDK_BRIEF_EXTENDED.md`
- Roadmap Phase 4: `docs/roadmap/06_IMPLEMENTATION_ROADMAP.md` (Weeks 19-20)
