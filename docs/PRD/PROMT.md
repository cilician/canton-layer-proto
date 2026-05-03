# Canton DeFi Infrastructure Layer — PROMT v3.0

## Контекст

Canton DeFi Infrastructure Layer (CDIL) — open-source инфраструктурный слой для институционального DeFi на Canton Network. Единственный проект в экосистеме Canton, предоставляющий:
- Переиспользуемые DeFi примитивы на DAML (matching engine, AMM pools, oracle, atomic swaps, dark pool)
- Единственный Rust SDK для Canton (crates.io)
- OmniChain шлюз — Canton как институциональный хаб для ликвидности из EVM, Cosmos, Substrate, SVM сетей
- Production reference dApp (https://1otc.cc)

**Репозиторий:** canton-ecosystem
**Production:** https://1otc.cc
**Грант:** 1,000,000 Canton Coins (5 milestones, 20 weeks)
**Брендинг:** Gybernaty & Kikimora Strategic Partnership

---

## АКТУАЛЬНОЕ СОСТОЯНИЕ (обновлено: 2026-02-25)

### ✅ Завершено:
- **Этап 1: Исследование и анализ (3/3)**
  - Полный аудит существующего кода (02_CURRENT_STATE.md)
  - Анализ конкурентной среды (20+ грантов Canton)
  - Определение уникальной ниши (DeFi Infrastructure — 0 конкурентов)
- **Этап 2: Архитектура и дизайн (3/3)**
  - 4-уровневая архитектура (DAML → Rust SDK → REST API → Frontend)
  - Спецификации 7 новых DAML шаблонов (06-09)
  - Спецификации 6 новых Rust крейтов (11)
  - REST API v2 + gRPC спецификации (16-17)
  - OmniChain adapter pattern (omnichain/00-03)
- **Этап 3: PRD документация (3/3)**
  - 23 документа охватывают все аспекты проекта
  - Milestone structure + acceptance criteria (5 milestones, 1M CC)
  - Landing page комплексный аудит и синхронизация
  - Ecosystem Synergies секция (6 проектов-партнёров)
  - SDK сравнение (Digital Asset DevKit / Molex Nexus / CDIL)
  - CIP-0100 compliance добавлен
  - Бюджет пересчитан на 1,000,000 CC
  - Брендинг обновлён: "Gybernaty & Kikimora Strategic Partnership"

### ❌ Не начато:
- Этап 4: Реализация Milestone 1 (DeFi DAML Primitives)
- Этап 5: Реализация Milestone 2 (Rust SDK v1.0 + crates.io)
- Этап 6: Реализация Milestone 3 (REST API v2 + Reference dApp)
- Этап 7: Реализация Milestone 4 (Production Hardening)
- Этап 8: Реализация Milestone 5 (OmniChain Gateway)

---

## СЛЕДУЮЩИЙ ШАГ

**Команда для AI**:

```
Начни Этап 4 (Реализация M1: DeFi DAML Primitives):

1. Создай MatchingEngine.daml по спецификации 06_NEW_MATCHING_ENGINE.md
2. Создай LiquidityPool.daml по спецификации 07_NEW_LIQUIDITY_POOL.md
3. Создай PriceOracle + AtomicSwap + Settlement по 08_NEW_PRICE_ORACLE.md
4. Создай DarkPool.daml по 09_NEW_DARK_POOL.md
5. Напиши тесты (25+ сценариев), собери DAR артефакты
```

---

## Статус Этапов

| Этап | Тема | Статус | Проходов |
|------|------|--------|----------|
| 1 | Исследование/Аудит | ✅ Завершён | 3/3 |
| 2 | Архитектура/Дизайн | ✅ Завершён | 3/3 |
| 3 | PRD Документация | ✅ Завершён | 3/3 |
| 4 | M1: DeFi DAML Primitives | ❌ Не начат | 0/3 |
| 5 | M2: Rust SDK v1.0 | ❌ Не начат | 0/3 |
| 6 | M3: REST API v2 + dApp | ❌ Не начат | 0/3 |
| 7 | M4: Production Hardening | ❌ Не начат | 0/3 |
| 8 | M5: OmniChain Gateway | ❌ Не начат | 0/3 |

---

## Технологический стек

| Компонент | Технология | Версия |
|-----------|-----------|--------|
| Smart Contracts | DAML | 2.10.3 (LF 1.15) |
| SDK | Rust | 2021 Edition, MSRV 1.77 |
| gRPC | Tonic + Prost | 0.14 |
| HTTP | Axum | 0.8 |
| Frontend | Next.js + React | 15 + 19 |
| Styling | Tailwind CSS | 4.x |
| Wallet | Wagmi + RainbowKit | 3.x |
| OmniChain EVM | Alloy | 0.12+ |
| OmniChain Cosmos | CosmRS + IBC | 0.16+ |
| Monitoring | Prometheus + Grafana + Loki | — |
| Container | Docker + Kubernetes | 1.28+ |

---

## Ключевые метрики

| Метрика | Сейчас | После гранта |
|---------|--------|--------------|
| DAML Templates | 10 | 17 (+7 DeFi incl. DarkPool) |
| DAML LOC | 1,666 | ~4,000 |
| Rust Crates | 14 | 22 (+4 DeFi + 2 OmniChain + 2 Infra) |
| Rust LOC | ~4,500 | ~14,000 |
| REST API Endpoints | 15 | 40+ |
| gRPC Services | 3 | 7 |
| Supported Chains | 1 (Canton) | 6+ (Canton + EVM + Cosmos + Substrate + SVM) |
| Test Coverage | ~40% | 80%+ |
| CIP Compliance | Partial | 5 CIPs (0056, 0047, 0082, 0100, 0103) |

---

## Структура PRD

```
docs/PRD/
├── PROMT.md                        ← ВЫ ЗДЕСЬ
├── AGI_PROMPT_METHODOLOGY.md       — Методология разработки
├── 00_INDEX.md                     — Навигация
├── 01_OVERVIEW.md                  — Видение, стратегия, архитектура
├── 02_CURRENT_STATE.md             — Аудит текущего кода
├── 03_MILESTONES.md                — Milestones и финансирование
├── 04_ACCEPTANCE_CRITERIA.md       — Критерии приёмки
├── daml-contracts/                 — DAML спецификации (05-09)
├── rust-sdk/                       — Rust SDK спецификации (09-11)
├── frontend/                       — Frontend спецификации (12-13)
├── infrastructure/                 — Инфраструктура (14-15)
├── omnichain/                      — OmniChain Gateway (00-03)
└── api-specs/                      — REST + gRPC (16-17)
```

---

## Версионирование

| Версия PROMT | Дата | Изменения |
|-------------|------|-----------|
| v1.0 | 2026-02-24 | Начальная версия PRD (4 milestones, 200K CC) |
| v2.0 | 2026-02-25 | + OmniChain Gateway, + Milestone 5, обновлены версии, 250K CC |
| v3.0 | 2026-02-25 | Бюджет 1M CC, PRD завершён (3/3), аудит лендинга, Ecosystem Synergies, CIP-0100, брендинг |
