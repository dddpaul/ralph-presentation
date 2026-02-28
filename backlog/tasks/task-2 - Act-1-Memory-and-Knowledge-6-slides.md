---
id: TASK-2
title: 'Act 1: Memory and Knowledge (6 slides)'
status: Done
assignee:
  - '@claude'
created_date: '2026-02-28 15:38'
updated_date: '2026-02-28 15:57'
labels: []
dependencies:
  - TASK-1
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Добавить в generate-slides.js слайды Акта 1. Разделитель 'Память и знания' (визуально отличается от контентных). 5 контентных слайдов: (1) Промпты ценнее кода — тезис о ценности промптов, контекст исчезает после сессии. (2) Наивный подход — цепочка PROMPT.md/PLAN.md/PROPOSAL.md, замусоривание репо. (3) Ландшафт решений — Obsidian+MCP, Beads, Serena, SuperClaude с краткой характеристикой. (4) Backlog.md — CLI+MCP, структура tasks/docs/decisions, правило 'сначала task'. (5) DEMO заглушка — Backlog в действии. Тема Ocean Gradient, смешанный язык RU+EN.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Слайд-разделитель Акт 1 с заголовком, визуально отличается от контентных (другой фон)
- [x] #2 Слайд 'Промпты ценнее кода' с тезисами о ценности контекста
- [x] #3 Слайд 'Наивный подход' с цепочкой файлов и выводом о замусоривании
- [x] #4 Слайд 'Ландшафт решений' с 4 инструментами и краткими характеристиками
- [x] #5 Слайд 'Backlog.md' с описанием CLI+MCP и ключевым правилом
- [x] #6 Демо-слайд с крупным DEMO и списком показа
- [x] #7 Скрипт запускается без ошибок и генерирует .pptx файл
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
## Детальное содержание слайдов

### Слайд 2 — Разделитель «Акт 1: Память и знания»
- Фон: сплошной Primary (065A82) или Accent (21295C)
- Крупный белый заголовок по центру: «Память и знания»
- Визуально отличается от контентных слайдов (темный фон)

### Слайд 3 — «Промпты ценнее кода»
- Заголовок: «Промпты ценнее кода»
- Тезисы (буллеты):
  • Промпты и описания задач пишутся людьми — это самое ценное
  • Код генерируется агентом, а идеи и решения — нет
  • Контекст диалога с агентом исчезает после сессии
  • Хочется сохранять для понимания причин решений и переиспользования

### Слайд 4 — «Наивный подход»
- Заголовок: «Наивный подход: файлы множатся»
- Визуал — цепочка файлов:
  PROMPT.md → PLAN.md → PROPOSAL.md
  Новая идея → PROMPT-1.md → PROPOSAL-1.md → IMPLEMENTATION-1.md
- Вывод (акцентный текст): Репозиторий замусоривается. Нет структуры, нет статусов, нет связи между задачами.

### Слайд 5 — «Ландшафт решений»
- Заголовок: «Ландшафт решений»
- 4 строки (таблица или icon+text rows):
  • Obsidian + MCP — структурированные md-файлы, много ручных действий
  • Beads (steveyegge) — БД со знаниями и тасками, CLI обертка, сложновато
  • Serena — IDE-бэкенд для LLM с LSP и memory, требует сервер
  • SuperClaude — фреймворк с MCP, памятью, ролями, командами
- Вывод: хочется чего-то проще — тулинг вокруг простых md-файлов

### Слайд 6 — «Backlog.md»
- Заголовок: «Backlog.md»
- Тезисы:
  • CLI + MCP интерфейс вокруг задач и документов в Markdown
  • Структура: backlog/tasks/, backlog/docs/, backlog/decisions/
  • Правило: перед любым изменением кода — сначала backlog task
  • При исследовании проекта агент читает backlog doc
- Ссылка (внизу слайда): github.com/MrLesk/Backlog.md

### Слайд 7 — DEMO «Backlog в действии»
- Фон: Secondary (1C7293) или другой отличающийся
- Крупная надпись: DEMO (60-72pt bold, белый)
- Подзаголовок: «Backlog в действии»
- Список показа:
  • Создание задачи через CLI
  • Жизненный цикл: To Do → In Progress → Done
  • Explore: агент читает backlog doc

Commit: `0f4ae49` - task-2: Act 1 slides — Memory and Knowledge

Implemented 6 slides for Act 1 (Memory and Knowledge): divider slide with dark primary background, 'Промпты ценнее кода' with bullet points, 'Наивный подход' with file chain visualization, 'Ландшафт решений' with tool cards, 'Backlog.md' with directory structure, DEMO slide. Files: generate-slides.js.
<!-- SECTION:NOTES:END -->
