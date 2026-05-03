# LANDING PAGE CONTENT PROMPT
## Canton OTC — Grant Application Landing Page

**Версия:** 1.0
**Дата:** 2026-02-24
**Цель:** Создать контент для лендинга, который максимизирует шансы на получение гранта от Canton Foundation

---

## Требования Canton Foundation (из GRANT_APPLICATION_EXCELLENCE_PROMPT.md)

### Официальные ссылки
- **Canton Grant Program:** https://canton.foundation/grants-program/
- **Canton Docs:** https://docs.sync.global/
- **GitHub Dev Fund:** https://github.com/canton-foundation/canton-dev-fund/
- **Контекст:** CIP-82 (Fund structure), CIP-100 (Tokenomics)

### Критерии оценки (Tech & Ops Committee)

| Criteria | Вопрос | Что нужно показать |
|----------|--------|-------------------|
| **Impact & Value** | Какой impact? | Real utility для институциональных клиентов, public good |
| **Protocol Alignment** | Насколько aligned? | 100% — Ledger API v2, DAML, Participant Node |
| **Scope & Feasibility** | Почему реализуем? | Уже работает — не с нуля |
| **Quality & Cost** | Почему стоим этих денег? | Production-tested, реальные пользователи |
| **Security** | Как обеспечим? | Third-party audit, formal verification |
| **Long-term** | Как поддержим? | Коммиттимся к поддержке 2+ лет |

---

## Анализ документов проекта

### 1. CANTON_GRANT_TECHNICAL_RD.md (основной документ заявки)

**Ключевая информация:**
- Production-ready платформа на Canton Network
- 5 production-ready DAML templates
- Rust SDK (canton-otc-api)
- Participant Node работает на 65.108.15.30

**Для лендинга взять:**
- Executive Summary — адаптировать для web
- Problem Statement — сократить до 3 пунктов
- Solution Overview — таблица компонентов со статусами
- Budget: $150,000 (детализация есть)

### 2. STACK_AND_IMPLEMENTATION_EXPERTISE_REPORT.md

**Оценка стека: 8/10**

**Сильные стороны:**
- Modern frontend: Next.js 15, React 19, TypeScript
- Полный набор сервисов: Treasury, Privacy, RealEstate, Oracle, Compliance, ZK
- Supabase под KYC/AML
- Wagmi/viem + RainbowKit для мультичейна

**Для лендинга взять:**
- Технологический стек (упростить)
- Production readiness
- Roadmap улучшений

### 3. CANTON_OMNICHAIN_SDK_BRIEF_EXTENDED.md

**Ключевая информация:**
- DevNet: 65.108.15.30
- gRPC: 65.108.15.30:30501
- HTTP: http://65.108.15.30:30757
- Canton версия: 0.5.8

**SDK Crates:**
| Crate | Статус |
|-------|--------|
| canton-core | Готов |
| canton-ledger-api | Подключен |
| canton-crypto | Готов |
| canton-wallet | В разработке |
| canton-transport | Готов |
| canton-reliability | В разработке |
| canton-observability | В разработке |

**Для лендинга взять:**
- Архитектурную диаграмму
- Преимущества для разработчиков и бизнеса
- Примеры кода (упростить)

---

## Структура лендинга (по секциям)

### 1. HERO SECTION

**Заголовок:** 
```
Canton OTC — Institutional DeFi Trading Platform
Построено на Canton Network
```

**Подзаголовок:**
```
Первая production-ready OTC-платформа для институциональных инвесторов.
Торгуйте цифровые активы с полным compliance и аудитом.
```

**CTA кнопки:**
- [Apply for Grant] → ведёт на форму заявки
- [View Demo] → ведёт на demo

**Социальное доказательство:**
- Production Node: 65.108.15.30
- Status: Active
- Users: [реальное число]

---

### 2. PROBLEM STATEMENT (сократить)

**Заголовок:** Почему институциональные инвесторы не могут войти в DeFi?

**Пункты:**
1. **Нет合规性** — существующие DeFi не соответствуют регуляторным требованиям
2. **Непрозрачность** — нет audit trail для compliance и KYC
3. **Риск контрагента** — нет надёжного escrow-механизма
4. **Фрагментация** — активы разбросаны по разным блокчейнам

---

### 3. SOLUTION OVERVIEW

**Заголовок:** Наше решение — Canton OTC

**Таблица компонентов:**

| Компонент | Статус | Описание |
|-----------|--------|----------|
| OtcOffer.daml | ✅ Production | Main OTC trading contract |
| Escrow.daml | ✅ Production | Escrow для расчётов |
| Collateral.daml | ✅ Production | Collateral management |
| Settlement.daml | ✅ Production | Settlement tracking |
| canton-otc-api | ✅ Production | Rust gRPC client |
| Production Node | ✅ Active | 65.108.15.30 |

**Почему работает:**
- DAML обеспечивает compliance на уровне кода
- Canton privacy — данные видны только участникам
- Полный audit trail для регуляторов

---

### 4. TECHNICAL EXPERTISE

**Заголовок:** Глубокая экспертиза в Canton

**Секция 1: Ledger API v2**
- Command Services (sync/async)
- Query Services (ACS, Transactions)
- Management Services (Party, Package)

**Секция: DAML Contracts**
- 5 production-ready templates
- Complex invariants
- Multi-jurisdiction compliance
- Observer pattern для auditors

**Секция: Rust SDK**
- Crate structure (core, ledger-api, transport, crypto, reliability, observability, omnichain)
- Tokio, Tonic, Prost
- OpenTelemetry

**Секция: Production Infrastructure**
- Participant Node: 65.108.15.30
- gRPC: 30501, HTTP: 30757
- Supabase (KYC, audit)
- Kubernetes ready

---

### 5. WHY US (Unique Value Proposition)

**Заголовок:** Почему мы — правильные партнёры

**Позиционирование:**
```
Для фондов и family offices, которые хотят безопасно торговать цифровыми активами,
Canton OTC — это платформа,
которая обеспечивает полный compliance и прозрачность.
В отличие от существующих DeFi решений,
мы уже работаем в production и предоставляем полный audit trail.
```

**Ключевые отличия:**
1. Мы не просим деньги на "идею" — мы уже построили
2. Production deployment — единственный в экосистеме
3. Реальные пользователи и транзакции
4. Full-stack экспертиза (DAML, Rust, Frontend)

---

### 6. IMPACT (Public Good)

**Заголовок:** Мы создаём Public Good

**Что откроем:**
- Open-source DAML templates
- Rust SDK для интеграторов
- Production deployment как reference
- Документация для разработчиков

**Impact для экосистемы:**
- Ускорение разработки других проектов на Canton
- Reference implementation для OTC trading
- SDK для разработчиков, не знакомых с DAML

---

### 7. TEAM & TRACK RECORD

**Заголовок:** Наша команда и история

**Timeline:**
- 2023 Q3: Research & analysis — Canton Network, DAML architecture
- 2024 Q1–Q3: Internal prototyping — DAML contracts, Participant Node experiments
- 2025 Q4: Public launch — canton-otc platform, production deployment
- 2026 Q1: Ecosystem buildout — 5 DAML templates, Rust SDK, grant application

**Credibility:**
- Production: 65.108.15.30
- Real users
- Полная интеграция Ledger API v2

---

### 8. ROADMAP & MILESTONES

**Заголовок:** План развития

**Milestones:**

| Milestone | Deliverable | Timeline | Budget |
|-----------|-------------|----------|--------|
| M1 | Advanced Command Processing | Month 1-2 | $25,000 |
| M2 | Privacy Enhancements | Month 2-3 | $25,000 |
| M3 | SDK Completion | Month 3-4 | $40,000 |
| M4 | Security Audit | Month 4-5 | $35,000 |
| M5 | Open Source Release | Month 5-6 | $25,000 |

**Budget: $150,000 (Canton Coins)**

---

### 9. EVALUATION RESPONSE

**Заголовок:** Как мы отвечаем на критерии оценки

| Criteria | Ответ |
|----------|-------|
| **Impact** | Open-source SDK, DAML templates ускорят экосистему |
| **Alignment** | 100% — Ledger API v2, DAML, Participant Node |
| **Feasibility** | Уже имеем working product |
| **Quality** | Production-tested, реальные пользователи |
| **Security** | Third-party audit + formal verification |
| **Long-term** | Коммиттимся 2+ лет |

---

### 10. CTA / CONTACT

**Заголовок:** Давайте построим будущее DeFi вместе

**Email:** dev-fund@canton.foundation

**Apply:** https://github.com/canton-foundation/canton-dev-fund/pulls

---

## Контент для извлечения из документов

### Из CANTON_GRANT_TECHNICAL_RD.md:
- [ ] Executive Summary (адаптировать)
- [ ] Problem Statement (сократить до 3 пунктов)
- [ ] Solution Overview (таблица)
- [ ] Technical Expertise (секции про Ledger API, DAML, Rust SDK)
- [ ] Production Infrastructure (IP, порты)
- [ ] Budget: $150,000
- [ ] Roadmap (5 milestones)

### Из STACK_AND_IMPLEMENTATION_EXPERTISE_REPORT.md:
- [ ] Оценка стека 8/10
- [ ] Технологии: Next.js 15, React 19, TypeScript
- [ ] Сервисы: Treasury, Privacy, RealEstate, Oracle, Compliance, ZK
- [ ] Production readiness ( strengths & recommendations)

### Из CANTON_OMNICHAIN_SDK_BRIEF_EXTENDED.md:
- [ ] Архитектурная диаграмма SDK
- [ ] Crate status table
- [ ] Преимущества для разработчиков и бизнеса
- [ ] Примеры кода (упростить)
- [ ] DevNet endpoints

---

## Tone Guidelines

- [ ] Используй "мы" (команда)
- [ ] Будь конкретным (цифры, факты)
- [ ] Избегай технического жаргона без объяснений
- [ ] Показывай, не рассказывай
- [ ] Storytelling: проблема → решение → impact

---

## Ссылки на требования Canton

1. **Grant Program:** https://canton.foundation/grants-program/
2. **Canton Docs:** https://docs.sync.global/
3. **Dev Fund GitHub:** https://github.com/canton-foundation/canton-dev-fund/

---

## Финальный чек-лист перед публикацией

- [ ] Все факты проверены
- [ ] Links работают
- [ ] Нет грамматических ошибок
- [ ] Tone соответствует Canton Foundation
- [ ] Каждый milestone имеет clear deliverable
- [ ] Бюджет реалистичен
- [ ] Ответы на все критерии оценки есть
