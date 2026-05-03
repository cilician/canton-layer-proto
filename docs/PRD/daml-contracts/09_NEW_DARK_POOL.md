# 09 — DarkPool.daml — Institutional Dark Pool Trading

## Overview

The DarkPool provides **anonymous block trading** for institutional participants on Canton Network. Unlike the public MatchingEngine order book, the DarkPool hides order details (size, price, identity) from all participants until a match is found — leveraging Canton's **sub-transaction privacy** as a native dark pool mechanism.

**Why Canton is uniquely suited for Dark Pools:**
- Sub-transaction privacy means counterparties see only their side of the trade
- No public mempool — zero front-running risk by design
- DAML's signatory model ensures only the operator sees the full book
- Regulatory compliance via ComplianceGateway before any match

**Design principle:** Orders are submitted to the operator who maintains a private matching book. Matching uses midpoint pricing (between best bid/ask from PriceOracle) to eliminate information leakage. Only matched counterparties learn about each other's existence, post-match.

---

## Dependencies

```daml
import OtcTypes (Asset, Price, OtcSide(..), Timestamps, ensureAsset, ensurePrice)
import PriceOracle (PriceOracle, QueryPrice)
import ComplianceGateway (ComplianceGateway, CheckCompliance)
import DA.Time (RelTime, addRelTime)
import DA.Optional (fromOptional, isSome)
import DA.Action (when)
```

---

## Type Definitions

```daml
-- Indication of Interest (IOI) — soft order without firm commitment
data IOIType
  = Natural         -- Real institutional flow
  | Conditional     -- Contingent on market conditions
    deriving (Eq, Show)

-- Dark order execution constraints
data ExecutionConstraint
  = MinimumQuantity Decimal   -- Minimum fill size (anti-gaming)
  | AllOrNone                 -- Must fill entirely or not at all
  | MinimumValue Decimal      -- Minimum notional value in USDT
    deriving (Eq, Show)

-- Pricing strategy for dark pool matches
data PricingStrategy
  = Midpoint                  -- (bestBid + bestAsk) / 2 from oracle
  | VWAP                      -- Volume-weighted average price (time window)
  | NearTouch                 -- Best bid for buys, best ask for sells
  | Pegged Decimal            -- Pegged to reference price +/- offset
    deriving (Eq, Show)

-- Match result for dark pool
data DarkMatchResult = DarkMatchResult with
  matchId        : Text
  buyOrderId     : Text
  sellOrderId    : Text
  matchPrice     : Decimal
  matchQuantity  : Decimal
  pricingMethod  : PricingStrategy
  matchedAt      : Time
    deriving (Eq, Show)
```

---

## Template: DarkOrder

```daml
template DarkOrder
  with
    operator     : Party        -- Dark pool operator (neutral)
    submitter    : Party        -- Institutional participant
    orderId      : Text         -- Unique order ID
    side         : OtcSide      -- Buy or Sell
    asset        : Asset        -- Trading pair
    quantity     : Decimal      -- Order size
    minFillQty   : Decimal      -- Minimum acceptable fill (anti-gaming)
    maxPrice     : Optional Decimal  -- Price ceiling for buys (optional)
    minPrice     : Optional Decimal  -- Price floor for sells (optional)
    pricing      : PricingStrategy   -- How to determine match price
    constraints  : [ExecutionConstraint]
    ioiType      : IOIType      -- Natural or conditional flow
    expiresAt    : Time         -- Auto-expiry
    createdAt    : Time
    auditors     : [Party]      -- Regulatory observers (see metadata only)
  where
    signatory operator, submitter
    observer auditors

    key (operator, orderId) : (Party, Text)
    maintainer key._1

    -- Invariants
    ensure quantity > 0.0
      && minFillQty > 0.0
      && minFillQty <= quantity

    -- Operator cancels stale/expired orders
    choice CancelDarkOrder : ()
      controller operator
      do
        now <- getTime
        assertMsg "Only expired orders can be force-cancelled" (now >= expiresAt)
        return ()

    -- Submitter withdraws their own order
    choice WithdrawDarkOrder : ()
      controller submitter
      do return ()

    -- Modify order (submitter only, creates new version)
    choice ModifyDarkOrder : ContractId DarkOrder
      with
        newQuantity    : Optional Decimal
        newMinFillQty  : Optional Decimal
        newMaxPrice    : Optional (Optional Decimal)
        newMinPrice    : Optional (Optional Decimal)
      controller submitter
      do
        now <- getTime
        assertMsg "Order not expired" (now < expiresAt)
        let qty = fromOptional quantity newQuantity
        let mfq = fromOptional minFillQty newMinFillQty
        assertMsg "minFillQty must be <= quantity" (mfq <= qty)
        create this with
          quantity = qty
          minFillQty = mfq
          maxPrice = fromOptional maxPrice newMaxPrice
          minPrice = fromOptional minPrice newMinPrice
```

---

## Template: DarkMatch

```daml
template DarkMatch
  with
    operator      : Party
    buyer         : Party
    seller        : Party
    matchId       : Text
    buyOrderId    : Text
    sellOrderId   : Text
    asset         : Asset
    matchPrice    : Decimal       -- Determined by pricing strategy
    matchQuantity : Decimal
    pricingMethod : PricingStrategy
    oraclePrice   : Decimal       -- Reference price at match time
    matchedAt     : Time
    settleBefore  : Time          -- Settlement deadline
    auditors      : [Party]
  where
    signatory operator, buyer, seller
    observer auditors

    key (operator, matchId) : (Party, Text)
    maintainer key._1

    -- Both parties confirm → triggers settlement via AtomicSwap
    choice ConfirmDarkMatch : ()
      controller buyer, seller
      do
        -- Create AtomicSwap for settlement
        -- (integrates with existing Settlement + Escrow stack)
        return ()

    -- Either party can reject within grace period
    choice RejectDarkMatch : ()
      with
        rejecter : Party
        reason   : Text
      controller rejecter
      do
        assertMsg "Only buyer or seller can reject"
          (rejecter == buyer || rejecter == seller)
        return ()

    -- Auto-expire unconfirmed matches
    choice ExpireDarkMatch : ()
      controller operator
      do
        now <- getTime
        assertMsg "Settlement deadline not reached" (now >= settleBefore)
        return ()
```

---

## Template: DarkPool

```daml
template DarkPool
  with
    operator        : Party
    poolId          : Text
    supportedAssets : [Asset]        -- Which pairs can trade here
    minOrderSize    : Decimal        -- Minimum order (prevents retail)
    minNotional     : Decimal        -- Minimum notional value in USDT
    pricingDefault  : PricingStrategy
    matchingFreq    : RelTime        -- Batch matching interval (e.g. every 5 min)
    maxSpread       : Decimal        -- Max allowed spread from oracle (e.g. 0.02 = 2%)
    activeOrders    : Int            -- Current order count
    totalMatched    : Decimal        -- Cumulative matched volume
    auditors        : [Party]
  where
    signatory operator
    observer auditors

    key (operator, poolId) : (Party, Text)
    maintainer key._1

    -- Submit new dark order to the pool
    nonconsuming choice SubmitDarkOrder : ContractId DarkOrder
      with
        submitter    : Party
        orderId      : Text
        side         : OtcSide
        asset        : Asset
        quantity     : Decimal
        minFillQty   : Decimal
        maxPrice     : Optional Decimal
        minPrice     : Optional Decimal
        pricing      : Optional PricingStrategy
        constraints  : [ExecutionConstraint]
        ioiType      : IOIType
        expiresAt    : Time
      controller operator, submitter
      do
        -- Validate asset is supported
        assertMsg "Asset not supported in this dark pool"
          (asset `elem` supportedAssets)

        -- Validate minimum size
        assertMsg "Order below minimum size"
          (quantity >= minOrderSize)

        now <- getTime

        -- TODO: call ComplianceGateway.CheckCompliance for submitter

        create DarkOrder with
          operator = operator
          submitter = submitter
          orderId = orderId
          side = side
          asset = asset
          quantity = quantity
          minFillQty = minFillQty
          maxPrice = maxPrice
          minPrice = minPrice
          pricing = fromOptional pricingDefault pricing
          constraints = constraints
          ioiType = ioiType
          expiresAt = expiresAt
          createdAt = now
          auditors = auditors

    -- Batch matching: operator runs periodic matching
    nonconsuming choice RunBatchMatch : [DarkMatchResult]
      with
        buyOrders  : [ContractId DarkOrder]
        sellOrders : [ContractId DarkOrder]
        oracleRef  : ContractId PriceOracle
      controller operator
      do
        -- 1. Fetch oracle midpoint price
        -- 2. Sort buys by time priority, sells by time priority
        -- 3. Match at midpoint where buy.maxPrice >= midpoint >= sell.minPrice
        -- 4. Respect minFillQty and constraints
        -- 5. Create DarkMatch contracts for each successful match
        return []

    -- Query pool statistics (non-consuming)
    nonconsuming choice GetPoolStats : (Int, Decimal)
      controller operator
      do
        return (activeOrders, totalMatched)
```

---

## Integration Map

```
DarkPool (this document)
    │
    ├── DarkOrder ──────────→ ComplianceGateway (jurisdiction check)
    │                              before order accepted
    │
    ├── RunBatchMatch ──────→ PriceOracle (midpoint reference price)
    │                              for fair pricing
    │
    ├── DarkMatch ──────────→ AtomicSwap (settlement execution)
    │                         → Escrow (fund locking)
    │                         → Settlement (confirmation tracking)
    │
    └── Auditors ───────────→ Observer-only access to metadata
                               (size, timing — NOT counterparty identity)
```

---

## Why Dark Pool on Canton

| Feature | Traditional Dark Pool | Canton Dark Pool |
|---------|----------------------|------------------|
| **Privacy** | Operator sees all, relies on trust | Sub-transaction privacy — cryptographic guarantee |
| **Front-running** | Possible via information leakage | Impossible — no public mempool |
| **Settlement** | T+2 via CCP | T+0 atomic via DAML contracts |
| **Compliance** | External systems, post-trade | On-ledger ComplianceGateway, pre-trade |
| **Audit** | Request from operator | Auditor party sees contracts in real-time |
| **Interoperability** | Siloed within venue | Composable with MatchingEngine, LiquidityPool |
| **Cross-chain** | Not applicable | OmniChain Gateway enables cross-chain dark pool |

---

## Test Scenarios

```daml
-- Test 1: Dark pool order lifecycle
testDarkPoolOrderLifecycle = script do
  -- Setup: operator, alice (institutional buyer), bob (institutional seller)
  -- 1. Operator creates DarkPool with minOrderSize = 10,000 CC
  -- 2. Alice submits buy order: 50,000 CC, Midpoint pricing, minFill = 10,000
  -- 3. Bob submits sell order: 30,000 CC, Midpoint pricing, minFill = 5,000
  -- 4. Operator fetches oracle midpoint ($0.77)
  -- 5. RunBatchMatch: matches 30,000 CC at $0.77 midpoint
  -- 6. DarkMatch created, both parties confirm
  -- 7. Alice's remaining 20,000 CC order stays in pool
  -- 8. Verify: neither Alice nor Bob saw each other's original order details

-- Test 2: Minimum size enforcement
testDarkPoolMinSize = script do
  -- 1. Operator creates DarkPool with minOrderSize = 10,000 CC
  -- 2. Retail user tries to submit 500 CC order → FAILS
  -- 3. Institutional user submits 50,000 CC → succeeds

-- Test 3: Price constraint validation
testDarkPoolPriceConstraints = script do
  -- 1. Alice: buy 100,000 CC, maxPrice = $0.80
  -- 2. Bob: sell 100,000 CC, minPrice = $0.85
  -- 3. Oracle midpoint = $0.77
  -- 4. RunBatchMatch: no match (midpoint < Bob's minPrice)
  -- 5. Oracle updates to $0.86 midpoint
  -- 6. RunBatchMatch: still no match (midpoint > Alice's maxPrice)
  -- 7. Both orders remain in pool

-- Test 4: AllOrNone constraint
testDarkPoolAllOrNone = script do
  -- 1. Alice: buy 100,000 CC with AllOrNone constraint
  -- 2. Bob: sell 50,000 CC
  -- 3. RunBatchMatch: no match (can't partially fill AllOrNone)
  -- 4. Charlie: sell 60,000 CC
  -- 5. Bob + Charlie combined = 110,000 CC > Alice's 100,000 CC
  -- 6. RunBatchMatch: matches Alice with Bob (50k) + Charlie (50k)

-- Test 5: Expired order cleanup
testDarkPoolExpiry = script do
  -- 1. Alice submits order with 1-hour expiry
  -- 2. Time passes > 1 hour
  -- 3. Operator calls CancelDarkOrder → succeeds
  -- 4. Order removed from pool
```

---

## Estimated LOC: ~450

| Component | LOC |
|-----------|-----|
| Type definitions | ~60 |
| DarkOrder template | ~100 |
| DarkMatch template | ~80 |
| DarkPool template | ~130 |
| Test scenarios | ~80 |
| **Total** | **~450** |
