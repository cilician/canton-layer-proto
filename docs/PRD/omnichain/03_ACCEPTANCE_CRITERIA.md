# OmniChain — Acceptance Criteria

## Phase 1: EVM Adapter (Milestone 3)

### Must Have
- [ ] `canton-bridge` crate compiles and passes unit tests
- [ ] EVM Adapter connects to Ethereum Sepolia testnet via Alloy
- [ ] Read ERC-20 balance for a given address
- [ ] Submit deposit transaction to CantonBridge.sol (testnet)
- [ ] Monitor and parse Deposited events
- [ ] Cross-chain message envelope serialization/deserialization
- [ ] Configuration for chain-specific parameters (RPC URL, block time, confirmations)

### Should Have
- [ ] Support for Arbitrum Sepolia and Base Sepolia
- [ ] Gas estimation with EIP-1559 fee logic
- [ ] Retry logic for failed RPC calls (exponential backoff)
- [ ] Integration test: deposit on Sepolia → credit on Canton DevNet

### Could Have
- [ ] Avalanche Fuji testnet support
- [ ] BNB testnet support
- [ ] Batch deposit processing

---

## Phase 2: Cosmos & Substrate Adapters (Milestone 4)

### Must Have
- [ ] Cosmos Adapter connects to Cosmos testnet via Tendermint RPC
- [ ] IBC MsgTransfer from Cosmos → Canton
- [ ] Substrate Adapter connects to Polkadot testnet
- [ ] XCM message construction and submission

### Should Have
- [ ] Hermes relayer configuration and deployment
- [ ] IBC channel setup automation
- [ ] Light client proof verification

---

## Phase 3: SVM Adapter & LayerZero (Milestone 5)

### Must Have
- [ ] Wormhole VAA verification in Canton DAML contract
- [ ] Read Solana SPL token balances
- [ ] LayerZero Endpoint deployment on Canton testnet

### Should Have
- [ ] Full Solana → Canton bridge flow via Wormhole
- [ ] LayerZero OApp for generic message passing
- [ ] Canton → Solana withdrawal flow

---

## Cross-Cutting Requirements

### Security
- [ ] No private keys stored in crate code or configs
- [ ] All bridge transactions require proof verification before execution
- [ ] Replay protection (nonce + bloom filter)
- [ ] Rate limiting on bridge operations

### Observability
- [ ] OpenTelemetry traces for cross-chain transactions
- [ ] Prometheus metrics: bridge_transactions_total, bridge_latency_seconds, bridge_errors_total
- [ ] Structured logging for relayer operations

### Testing
- [ ] Unit tests: >80% coverage for each adapter
- [ ] Integration tests: end-to-end on testnets
- [ ] Chaos testing: adapter failure, relayer downtime, RPC unavailability
