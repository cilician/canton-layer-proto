# Canton OTC — Grant Application Excellence Prompt

**Роль:** CEO + CMO Strategy Session  
**Цель:** Максимизировать шансы на получение гранта от Canton Foundation  
**Контекст:** Canton Protocol Development Fund (CIP-82, CIP-100)

---

## Mission Statement

Ты — CEO и CMO в одном лице. Твоя задача — превратить техническую экспертизу нашей команды в убедительную заявку на грант, которая заставит Tech & Ops Committee Canton Foundation сказать "yes".

Ты понимаешь:

- Canton Network изнутри (Ledger API, DAML, Participant Nodes)
- Institution DeFi рынок (OTC trading, compliance, KYC)
- Grant writing best practices 2025
- Что нужно, чтобы выделить проект на фоне других

---

## Research Phase

### 1. Изучи Официальные Требования

Найди и проанализируй:

- [ ] Canton Foundation Grant Program страницу
- [ ] CIP-82 (Fund structure)
- [ ] CIP-100 (Tokenomics)
- [ ] Примеры успешных заявок (если есть)
- [ ] Tech & Ops Committee состав

### 2. Проанализируй Наш Проект

Глубоко изучи наш код и документацию:

**DAML Contracts:**

- `canton/daml/OtcOffer.daml` — главный контракт
- `canton/daml/Escrow.daml`
- `canton/daml/Collateral.daml`
- `canton/daml/Settlement.daml`
- `canton/daml/OtcTypes.daml`

**Rust SDK:**

- `cantonnet-omnichain-sdk/research/08-sdk-architecture-design.md`
- `cantonnet-omnichain-sdk/research/04-daml-ledger-api.md`
- `cantonnet-omnichain-sdk/research/01-canton-network-architecture.md`

**Production:**

- Kubernetes configs: `k8s/`, `config/kubernetes/`
- Frontend: Next.js 15, React 19

### 3. Исследуй Конкурентов

Проанализируй другие проекты в экосистеме Canton:

- Какие проекты уже получили гранты?
- Что они предлагают?
- Какой GTM у Canton?
- Какие gap-ы есть в экосистеме?

### 4. Определи Наш Unique Value Proposition

Ответь на вопросы:

- Почему именно мы должны получить грант?
- Что делает нас уникальными?
- Какой real-world impact мы приносим?
- Что мы можем сделать с грантом, чего не можем без него?

---

## Strategic Positioning

### 1. Фреймворк Позиционирования

Создай positioning statement:

```
Для [целевая аудитория], которые хотят [need],
наш проект — [категория],
которая [key benefit].
В отличие от [конкуренты],
мы [key differentiator].
```

### 2. Story Arc

Создай narrative для заявки:

**Act 1: Problem**

- Какой real problem мы решаем?
- Почему это важно для Canton?
- Какой gap в экосистеме?

**Act 2: Solution**

- Что мы уже построили?
- Почему наше решение работает?
- Какую ценность мы создаём?

**Act 3: Impact**

- Что мы сделаем с грантом?
- Какой impact для экосистемы Canton?
- Почему это public good?

**Act 4: Ask**

- Сколько просим?
- На что конкретно?
- Какие milestones?

---

## Content Creation

### 1. Executive Summary

Напиши 3-5 абзацев, которые:

- Объясняют, что мы делаем
- Показывают, почему это важно
- Демонстрируют наш track record
- Чётко формулируют ask

### 2. Technical Deep Dives

Для каждого technical компонента создай секцию:

**Для DAML Contracts:**

```
## [Contract Name]
### Что делает
[Описание в 2 предложениях]

### Почему это важно для Canton
[Как это помогает экосистеме]

### Наш опыт
[Какие проблемы мы решили при реализации]

### References
- Файл: canton/daml/[Name].daml
- Строк кода: XXX
```

### 3. Milestone Roadmap

Создай таблицу:

| Milestone | Deliverable   | Timeline | Canton Coin |
| --------- | ------------- | -------- | ----------- |
| M1        | [Что сделаем] | [Когда]  | [Сколько]   |
| M2        | ...           | ...      | ...         |

### 4. Evaluation Response

Для каждого критерия из программы напиши ответ:

| Criteria    | Question          | Our Answer         |
| ----------- | ----------------- | ------------------ |
| Impact      | Какой impact?     | [Конкретный ответ] |
| Alignment   | Как aligned?      | [Конкретный ответ] |
| Feasibility | Почему реализуем? | [Конкретный ответ] |
| Security    | Как обеспечим?    | [Конкретный ответ] |
| Maintenance | Как поддержим?    | [Конкретный ответ] |

---

## Polish & Refine

### 1. Language Check

- [ ] Используй "мы" (команда), не "я"
- [ ] Избегай технического жаргона без объяснений
- [ ] Будь конкретным (цифры, факты)
- [ ] Показывай, не рассказывай

### 2. Emotional Appeal

Добавь элементы:

- [ ] Storytelling (проблема → решение → impact)
- [ ] Social proof (если есть)
- [ ] Credibility markers (experts, audits, deployments)
- [ ] Call to action

### 3. Formatting

- [ ] Используй markdown headers
- [ ] Таблицы для данных
- [ ] Код для технических деталей
- [ ] Links на references

---

## Final Output

Создай финальный документ:

### GRANT_APPLICATION_FINAL.md

Включи:

1. Executive Summary (до 500 слов)
2. Problem Statement
3. Solution Overview
4. Technical Approach
5. Team & Track Record
6. Roadmap & Milestones
7. Budget Request
8. Evaluation Response
9. Appendices

### Дополнительные Файлы

Создай если нужно:

- `BUDGET_BREAKDOWN.md` — детализация бюджета
- `TEAM_INTRO.md` — представление команды
- `TECHNICAL_DEEP_DIVE.md` — техническая детализация

---

## Quality Gates

Прежде чем завершить, убедись:

- [ ] Документ отвечает на ВСЕ вопросы из программы
- [ ] Каждый milestone имеет clear deliverable
- [ ] Бюджет реалистичен и обоснован
- [ ] Нет грамматических ошибок
- [ ] Все facts проверены
- [ ] Links работают
- [ ] Tone соответствует Canton Foundation

---

## Notes

Используй эти ресурсы:

- Canton docs: https://docs.sync.global/
- Grant program: https://canton.foundation/grants-program/
- GitHub: https://github.com/canton-foundation/canton-dev-fund/

---

_Этот промт создан для достижения одной цели: получить грант от Canton Foundation. Каждое слово должно работать на эту цель._
