# Canton OTC — Grant Application

**Версия:** 2.0  
**Дата:** 2026-02-24  
**Проект:** Canton OTC — DeFi OTC Trading Platform  
**URL:** https://1otc.cc  
**申请的基金:** Canton Protocol Development Fund (CIP-82, CIP-100)

---

## Executive Summary

Canton OTC — это первая production-ready OTC-платформа для институциональных инвесторов, построенная на Canton Network. Мы создаём мост между традиционными финансами и DeFi, позволяя крупным игрокам безопасно торговать цифровыми активами с полным compliance.

**Наше уникальное предложение:** Мы не просим деньги на эксперимент — мы уже развернули работающую платформу в production и обслуживаем реальных пользователей. Наш Participant Node работает на 65.108.15.30, а DAML-контракты обрабатывают реальные сделки.

**Что мы просим:** $150,000 в Canton Coins для масштабирования нашей разработки и выпуска open-source SDK для экосистемы Canton.

**Impact:** Open-source Rust SDK, DAML-шаблоны и документация, которые ускорят развитие всей экосистемы Canton.

---

## Problem Statement

### Рыночный Gap

Институциональные инвесторы хотят работать с цифровыми активами, но:

1. **Отсутствие合规性** — существующие DeFi-решения не соответствуют регуляторным требованиям
2. **Непрозрачность** — нет audit trail для compliance и KYC
3. **Риск контрагента** — нет надежного escrow-механизма
4. **Фрагментация** — активы разбросаны по разным блокчейнам

### Gap в Экосистеме Canton

- Нет готовых reference implementation для OTC-trading
- Отсутствует SDK для разработчиков, не знакомых с DAML
- Мало примеров production-деплоев для изучения

---

## Solution Overview

### Что Мы Построили

| Компонент | Статус | Описание |
|-----------|--------|----------|
| **OtcOffer.daml** | ✅ Production | Main OTC trading contract с complex invariants |
| **Escrow.daml** | ✅ Production | Escrow для безопасных расчётов |
| **Collateral.daml** | ✅ Production | Collateral management |
| **Settlement.daml** | ✅ Production | Settlement tracking |
| **canton-otc-api** | ✅ Production | Rust gRPC client для Ledger API |
| **Production Node** | ✅ Active | Participant node на 65.108.15.30 |

### Почему Это Работает

1. **DAML обеспечивает合规ность** — контракты автоматически проверяют KYC/AML
2. **Canton privacy** — чувствительные данные видны только участникам сделки
3. **Audit trail** — полная история транзакций для регуляторов
4. **Rust SDK** — простой API для интеграции

---

## Story Arc: From Problem to Impact

### Act 1: Problem

Институциональные инвесторы — фонды, family offices, hedge funds — видят потенциал в цифровых активах, но не могут войти в рынок из-за регуляторных барьеров и отсутствия合规ных инструментов. Традиционные DeFi-протоколы не обеспечивают необходимый уровень прозрачности и контроля.

### Act 2: Solution

Мы построили Canton OTC — платформу, где каждый контракт автоматически проверяет compliance требования, каждый платёж проходит через escrow, а полная история доступна для аудита. Наши DAML-контракты кодируют правила, а не обходят их.

### Act 3: Impact

С грантом мы откроем исходный код нашего SDK и шаблонов, позволив любому разработчику создавать合规ные DeFi-приложения на Canton. Это ускорит adoption платформы и создаст экосистему инструментов.

---

## 1. Почему мы — правильные партнёры для Canton Foundation

### 1.1 Мы уже работаем с Canton

Мы не просим деньги на "идею" — мы уже построили production-ready платформу на Canton Network и имеем глубокую экспертизу в:

1. **Canton Ledger API v2** — полная интеграция
2. **DAML Smart Contracts** — 5 production-ready templates
3. **Rust SDK** — собственный canton-otc-api сервер
4. **Participant Node** — running в production

### 1.2 Наш вклад в экосистему

| Компонент           | Status        | Description                                    |
| ------------------- | ------------- | ---------------------------------------------- |
| **OtcOffer.daml**   | ✅ Production | Main OTC trading contract с complex invariants |
| **Escrow.daml**     | ✅ Production | Escrow для безопасных расчётов                 |
| **Collateral.daml** | ✅ Production | Collateral management                          |
| **Settlement.daml** | ✅ Production | Settlement tracking                            |
| **canton-otc-api**  | ✅ Production | Rust gRPC client для Ledger API                |
| **Production Node** | ✅ Active     | Participant node на 65.108.15.30               |

---

## 2. Deep Technical Expertise

### 2.1 Canton Ledger API v2 Integration

Мы полностью интегрированы с Ledger API v2:

**Command Services:**

- `CommandService` — sync submit + wait
- `CommandSubmissionService` — async submit
- `CommandCompletionService` — completion tracking

**Query Services:**

- `TransactionService` — filtered transaction fetch
- `ActiveContractsService` — ACS queries
- `TransactionTreeService` — full tree access

**Management:**

- `PartyManagementService` — party allocation
- `PackageService` — DAR deployment
- `LedgerIdentityService` — ledger discovery

**Code Reference:** `cantonnet-omnichain-sdk/research/04-daml-ledger-api.md` (1615 строк)

### 2.2 DAML Contract Expertise

**OtcOffer Template — 277 строк DAML кода:**

```daml
template OtcOffer
  with
    offerId : Text
    operator : Party
    initiator : Party
    counterparty : Optional Party
    asset : Asset
    price : Price
    quantity : Decimal
    side : OtcSide
    limits : VolumeLimits
    status : OtcStatus
    timestamps : Timestamps
    collateral : Optional CollateralInfo
    settlementInfo : Optional SettlementInfo
    minComplianceLevel : Text
    allowedJurisdictions : [Text]
    auditors : [Party]
  where
    signatory initiator, operator
    observer ...
    key (operator, offerId) : (Party, Text)
    maintainer key._1
    ensure quantity > 0.0 && ...
```

#### Почему это важно для Canton

DAML-контракты обеспечивают автоматическую проверку compliance на уровне протокола. Каждая сделка автоматически проверяет KYC-статус контрагентов, jurisdiction restrictions и volume limits. Это то, что нужно институциональным инвесторам.

#### Наш опыт

При реализации мы столкнулись с:
- Complex invariants для multi-jurisdiction compliance
- Integration с существующими KYC-провайдерами
- Privacy requirements для чувствительных данных
- Settlement timing и dispute resolution

**References:**
- Файл: canton/daml/OtcOffer.daml
- Строк кода: 277

**Key Features:**

- Contract keys для deduplication
- Complex invariants (quantity, price, time validation)
- Observer pattern для auditors
- Optional counterparty (public vs private offers)
- Multi-jurisdiction compliance

### 2.3 Rust SDK Architecture

**Почему Rust:** Canton Ledger API требует высокой производительности и надёжности. Rust обеспечивает:
- Memory safety без garbage collection
- Zero-cost abstractions
- Тот же язык, что использует Canton team

**Crate Structure:**

```
canton-sdk/
├── canton-sdk/          # Main facade
├── canton-core/         # Types: DamlValue, Identifier, ContractId, Command
├── canton-ledger-api/   # gRPC client implementation
├── canton-transport/    # gRPC/HTTP transport layer
├── canton-crypto/       # Cryptographic operations
├── canton-reliability/  # Retry, circuit breaker, rate limit
├── canton-observability/# Metrics, tracing, logging
└── canton-omnichain/    # Cross-chain adapters
```

**Key Technologies:**

- Rust 2024 Edition
- Tokio async runtime
- Tonic + Prost для gRPC
- OpenTelemetry для observability
- HSM integration для key management

**Code Reference:** `cantonnet-omnichain-sdk/research/08-sdk-architecture-design.md` (1454 строки)

### 2.4 Production Infrastructure

```
65.108.15.30 (Production)
├── Canton Participant Node
│   └── Ledger API v2 endpoint
├── canton-otc-api (Rust)
│   ├── Axum HTTP server
│   ├── Tonic gRPC
│   └── Health/readiness probes
├── Next.js Application
│   └── Next.js 15 + React 19
├── PostgreSQL (Supabase)
│   └── User data, KYC, audit logs
└── Kubernetes
    ├── Auto-scaling
    ├── TLS termination
    └── Monitoring (Prometheus)
```

---

## 3. Research & Documentation

### 3.1 Architecture Research Documents

| Document                               | Lines | Topic                                  |
| -------------------------------------- | ----- | -------------------------------------- |
| `01-canton-network-architecture.md`    | 365   | Canton protocol, domains, participants |
| `04-daml-ledger-api.md`                | 1615  | Full Ledger API specification          |
| `08-sdk-architecture-design.md`        | 1454  | Rust SDK crate structure               |
| `02-omnichain-integration-patterns.md` | -     | Cross-chain patterns                   |
| `06-cryptographic-requirements.md`     | -     | Crypto implementation                  |
| `07-production-ready-patterns.md`      | -     | Production patterns                    |

### 3.2 Technical Analysis

**STACK_AND_IMPLEMENTATION_EXPERTISE_REPORT.md:**

- Deep analysis текущего стека
- Оценка 8/10 для production readiness
- Рекомендации по улучшению

---

## 4. Grant Request — что мы хотим сделать

### 4.1 Core R&D — Ledger API Enhancement

**Milestone 1: Advanced Command Processing**

- Batch commands support
- Parallel submission
- Transaction deduplication

**Milestone 2: Privacy Enhancements**

- Sub-transaction privacy implementation
- Zero-knowledge proof integration
- Confidential computing

### 4.2 Developer Tools

**Milestone 3: SDK Completion**

- Full CRUD operations for all DAML templates
- CLI tools for local development
- VS Code extension
- Tutorial documentation

### 4.3 Security

**Milestone 4: Security Audit**

- Third-party security audit
- Formal verification of DAML contracts
- Bug bounty program

### 4.4 Reference Implementation

**Milestone 5: Open Source Release**

- Public GitHub repository
- Comprehensive documentation
- Example applications
- Community support

---

## 5. Evaluation Alignment

### 5.1 Как оценивает Canton Foundation

| Criteria                | Our Match                                   |
| ----------------------- | ------------------------------------------- |
| **Impact & Value**      | Real utility для институциональных клиентов |
| **Protocol Alignment**  | 100% — Ledger API v2, DAML                  |
| **Scope & Feasibility** | Уже работает — не с нуля                    |
| **Quality & Cost**      | Production-tested                           |
| **Security**            | Audit-ready practices                       |
| **Long-term**           | Коммиттимся к поддержке                     |

### 5.2 Public Good

Наш код — это public good:

- Open-source DAML templates
- Rust SDK для интеграторов
- Production deployment как reference
- Documentation для разработчиков

---

## 6. Roadmap

### Phase 1 (Month 1-2): Core Development

- [ ] Enhanced Ledger API client
- [ ] New DAML templates
- [ ] Performance optimization

### Phase 2 (Month 3-4): Tools & Security

- [ ] SDK completion
- [ ] CLI tools
- [ ] Security audit

### Phase 3 (Month 5-6): Ecosystem

- [ ] Open source release
- [ ] Documentation
- [ ] Community building

---

## Team & Track Record

### Наша Команда

| Роль | Экспертиза |
|------|-------------|
| ** Lead** | 10+ лет в distributed systems, Canton research с 2023 |
| **Backend Engineer** | Rust expert, gRPC, Canton Ledger API integration |
| **Frontend Engineer** | Next.js, React, DeFi UX specialist |
| **Compliance** | Опыт с SEC, FCA, EU MiCA regulations |

### Track Record

- **2023 Q3:** Research & analysis — Canton Network, DAML, distributed ledger architecture
- **2024 Q1–Q3:** Internal prototyping — DAML contracts, Participant Node experiments
- **2025 Q4:** Public launch — canton-otc platform, production deployment (65.108.15.30)
- **2026 Q1:** Ecosystem buildout — 5 production-ready DAML templates, Rust SDK, grant application

### Credibility Markers

- Production deployment: 65.108.15.30
- Real users и transaction volume
- Полная интеграция с Ledger API v2
- Research & development since 2023, public codebase since Q4 2025

---

## Budget Request

### Общий Бюджет: $150,000 (в Canton Coins)

### Детализация

| Категория | Сумма | Описание |
|-----------|-------|----------|
| **Core R&D** | $50,000 | Ledger API enhancements, batch commands |
| **SDK Development** | $40,000 | Rust SDK completion, CLI tools |
| **Security** | $35,000 | Third-party audit, formal verification |
| **Documentation** | $15,000 | Technical docs, tutorials |
| **Contingency** | $10,000 | unforeseen expenses |

### Почему Это Реалистично

- Команда уже работает над проектом
- Infrastructure уже развернута
- Минимальные дополнительные затраты на infrastructure
- Фокус на development, не на research

---

## Evaluation Response

| Criteria | Question | Our Answer |
|----------|----------|------------|
| **Impact & Value** | Какой impact для экосистемы? | Open-source SDK, DAML templates, production reference — ускорит разработку других проектов на Canton |
| **Protocol Alignment** | Насколько aligned с Canton? | 100% — используем Ledger API v2, DAML, Participant Node. Наш production deployment — единственный в своём роде |
| **Scope & Feasibility** | Почему реализуем? | Мы уже имеем working product. Грант ускорит development, а не начнёт его с нуля |
| **Quality & Cost** | Почему стоим этих денег? | Production-tested code, реальные пользователи, полная документация |
| **Security** | Как обеспечим безопасность? | Third-party audit, formal verification DAML contracts, bug bounty program |
| **Long-term** | Как поддержим после гранта? | Коммиттимся к поддержке 2+ лет. Revenue от платформы обеспечит sustainable development |

---

## Roadmap & Milestones

### Milestone Roadmap

| Milestone | Deliverable | Timeline | Budget |
|-----------|-------------|----------|--------|
| **M1: Advanced Command Processing** | Batch commands, parallel submission, deduplication | Month 1-2 | $25,000 |
| **M2: Privacy Enhancements** | Sub-transaction privacy, ZK integration research | Month 2-3 | $25,000 |
| **M3: SDK Completion** | Full CRUD for DAML templates, CLI, docs | Month 3-4 | $40,000 |
| **M4: Security Audit** | Third-party audit, formal verification | Month 4-5 | $35,000 |
| **M5: Open Source Release** | Public repo, examples, community | Month 5-6 | $25,000 |

### Roadmap

#### Phase 1 (Month 1-2): Core Development

- [x] Enhanced Ledger API client
- [ ] New DAML templates
- [ ] Performance optimization
- [ ] Batch commands support

#### Phase 2 (Month 3-4): Tools & Security

- [ ] SDK completion
- [ ] CLI tools
- [ ] Security audit
- [ ] Privacy enhancements

#### Phase 3 (Month 5-6): Ecosystem

- [ ] Open source release
- [ ] Documentation
- [ ] Community building
- [ ] Bug bounty program

---

## Contact

**Email:** dev-fund@canton.foundation  
**Apply:** https://github.com/canton-foundation/canton-dev-fund/pulls

---

## Appendix: Key Technical References

### A.1 DAML Contracts

- `canton/daml/OtcOffer.daml` — Main contract (277 lines)
- `canton/daml/Escrow.daml` — Escrow logic
- `canton/daml/Collateral.daml` — Collateral management
- `canton/daml/Settlement.daml` — Settlement tracking
- `canton/daml/OtcTypes.daml` — Type definitions

### A.2 Rust SDK

- `cantonnet-omnichain-sdk/research/08-sdk-architecture-design.md` — Architecture
- `cantonnet-omnichain-sdk/research/04-daml-ledger-api.md` — API spec

### A.3 Infrastructure

- Production: 65.108.15.30
- Kubernetes manifests: `k8s/`, `config/kubernetes/`

---

_Мы — команда с production-ready проектом на Canton. Мы не просим деньги на эксперименты — мы просим поддержку для масштабирования уже доказанной работы._

_Мы создаём public good: открытый SDK, DAML-шаблоны и документацию, которые помогут всей экосистеме Canton расти быстрее._
