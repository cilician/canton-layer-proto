# OmniChain Adapters — Technical Specification

## EVM Adapter

**Covers:** Ethereum, Arbitrum, Base, Avalanche, BNB Chain

### Tech Stack
- **Alloy** — Rust EVM toolkit (successor to ethers-rs)
  - `alloy-provider` — JSON-RPC provider
  - `alloy-signer` — transaction signing
  - `alloy-contract` — ABI encoding/decoding
- **Transport:** JSON-RPC over HTTPS/WSS
- **Signing:** ECDSA secp256k1

### Capabilities
- Read ERC-20/ERC-721 balances and approvals
- Submit transactions to bridge contracts (CantonBridge.sol)
- Monitor events for deposit/withdrawal confirmation
- Gas estimation and EIP-1559 fee management
- Chain-specific configuration (block time, finality, RPC endpoints)

### Chain-Specific Notes

| Chain | Finality | Block Time | Notes |
|-------|----------|------------|-------|
| Ethereum | ~12 min (32 slots) | 12s | Highest security, slower finality |
| Arbitrum | ~10 min (L1 settlement) | 250ms | Fast execution, L1 security |
| Base | ~10 min (L1 settlement) | 2s | Coinbase sequencer |
| Avalanche | ~2s (instant) | 2s | Subnet architecture |
| BNB Chain | ~3s | 3s | 21 validators, fast finality |

### Bridge Contract Interface

```solidity
interface ICantonBridge {
    function deposit(
        address token,
        uint256 amount,
        bytes32 cantonPartyId,
        bytes calldata metadata
    ) external;

    function withdraw(
        address token,
        uint256 amount,
        address recipient,
        bytes calldata cantonProof
    ) external;

    event Deposited(
        bytes32 indexed depositId,
        address indexed token,
        uint256 amount,
        bytes32 cantonPartyId
    );
}
```

---

## Cosmos Adapter

**Covers:** Cosmos Hub, Osmosis, and any IBC-enabled chain

### Tech Stack
- **IBC Protocol** — Inter-Blockchain Communication
- **Tendermint RPC** — block/tx queries
- **Transport:** gRPC + Tendermint WebSocket

### Capabilities
- IBC token transfers (MsgTransfer)
- IBC channel management (open, close, ack)
- Tendermint light client verification
- Multi-hop IBC routing (via Packet Forward Middleware)

### IBC Integration

```
Canton ←→ IBC Relayer ←→ Cosmos Hub / Osmosis
              │
         hermes / rly
```

- **Relayer software:** Hermes (Rust) or Go relayer
- **Channel:** `transfer/channel-X` with Canton port
- **Denom mapping:** `ibc/<hash>` → Canton asset ID

---

## Substrate Adapter

**Covers:** Polkadot, Kusama, and custom parachains

### Tech Stack
- **XCMP** — Cross-Consensus Message Format
- **Substrate RPC** — JSON-RPC
- **Transport:** WebSocket

### Capabilities
- XCM message construction and submission
- Parachain → Relay Chain → Parachain routing
- Asset teleportation and reserve transfers
- Substrate storage queries

---

## SVM Adapter (Planned)

**Covers:** Solana

### Tech Stack
- **Wormhole SDK** — cross-chain messaging
- **Solana RPC** — JSON-RPC
- **Anchor framework** — program interaction

### Capabilities (Planned)
- SPL token transfers via Wormhole
- Wormhole VAA (Verified Action Approval) verification
- Solana program interaction for bridge deposits
- Transaction confirmation tracking (max finality ~400ms)

### Wormhole Integration

```
Canton → Canton Bridge Contract (DAML)
    → Wormhole Guardian Network
        → Wormhole Core Bridge (Solana)
            → SPL Token Transfer
```

### Implementation Priority
- Phase 1: Read-only — query Solana balances, verify Wormhole VAAs
- Phase 2: Write — submit bridge transactions via Wormhole
- Phase 3: Full bidirectional — atomic swaps Canton ↔ Solana
