---
id: TASK-4
title: 'Act 3: Security + Conclusions + Links (6 slides)'
status: Done
assignee:
  - '@claude'
created_date: '2026-02-28 15:38'
updated_date: '2026-02-28 16:06'
labels: []
dependencies:
  - TASK-3
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Добавить в generate-slides.js слайды Акта 3 и финала. Разделитель 'Безопасность'. 5 контентных слайдов: (1) Три уровня защиты — alignment/sandboxing/devcontainer, визуал три слоя. (2) Devcontainer — devcontainer.json/Dockerfile/init-firewall.sh, полная изоляция. (3) DEMO заглушка — Ralph Loop + Devcontainer. (4) Итоги — два столбца минусы/плюсы. (5) Ссылки — Backlog.md, snarktank/ralph, dddpaul/ralph, containers.dev, ghuntley.com/ralph. Тема Ocean Gradient, смешанный язык RU+EN.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Слайд-разделитель Акт 3 с заголовком, визуально отличается от контентных
- [x] #2 Слайд 'Три уровня защиты' с тремя уровнями и визуалом
- [x] #3 Слайд 'Devcontainer' с компонентами и сутью изоляции
- [x] #4 Демо-слайд с крупным DEMO и примером devcontainer
- [x] #5 Слайд 'Итоги' с двумя столбцами минусы/плюсы
- [x] #6 Слайд 'Ссылки' со всеми 5 ссылками
- [x] #7 Скрипт запускается без ошибок и генерирует финальный .pptx с 20 слайдами
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
## Детальное содержание слайдов

### Слайд 15 — Разделитель «Акт 3: Безопасность»
- Фон: сплошной Primary (065A82) или Accent (21295C)
- Крупный белый заголовок по центру: «Безопасность»
- Визуально отличается от контентных слайдов (темный фон)

### Слайд 16 — «Три уровня защиты»
- Заголовок: «Безопасность: три уровня защиты»
- Визуал: три слоя (пирамида или концентрические круги, снизу вверх):
  • Уровень 1 — Alignment модели:
    — Claude не сразу «поймет» опасный запрос
    — Легко обходится
  • Уровень 2 — Sandboxing приложения:
    — Ограничения на bash tool, агент спрашивает разрешение
    — На macOS из коробки, на Linux нет
    — Скрипты выполняются в общем user namespace
    — docs: code.claude.com/docs/en/sandboxing
  • Уровень 3 — Devcontainer (Docker):
    — Полная изоляция на уровне контейнера
    — Спецификация вокруг Dockerfile
    — Работает на разных ОС и runtime (вплоть до Kubernetes)
    — Поддержка в IDE

### Слайд 17 — «Devcontainer: как это работает»
- Заголовок: «Devcontainer: как это работает»
- Компоненты (список или схема):
  • devcontainer.json — конфигурация контейнера (extensions, mounts, env vars, ports)
  • Dockerfile — образ со всеми зависимостями (Node.js, Claude Code, zsh, git-delta)
  • init-firewall.sh — iptables для ограничения сети (NET_ADMIN, NET_RAW capabilities)
- Суть: агент работает внутри контейнера с полными правами (--dangerously-skip-permissions), но полностью изолирован от хоста
- Ссылка: containers.dev

### Слайд 18 — DEMO «Ralph Loop + Devcontainer»
- Фон: Secondary (1C7293) или другой отличающийся
- Крупная надпись: DEMO (60-72pt bold, белый)
- Подзаголовок: «Ralph Loop + Devcontainer»
- Пример: ./ralph.sh --devcontainer на проекте task-tracker

### Слайд 19 — «Итоги: плюсы и минусы»
- Заголовок: «Итоги»
- Два столбца:
  МИНУСЫ (левый столбец):
  • Объем тулинга и вариаций зашкаливает
  • Настройка CLAUDE.md — процесс проб и ошибок (оптимизировал — отвалилось)
  • В автономе агент может зависнуть, не видно что делает
  • Devcontainer: отдельные Dockerfile под каждый стек, долгий bootstrap
  • Не подходит для параллельной разработки (локальные таски, git flow)

  ПЛЮСЫ (правый столбец):
  • Рабочие готовые решения для автономной и безопасной разработки
  • Тиражируемость: работает с Claude, Codex, Gemini
  • Полный контроль и контекст в одном месте (не размазан по Obsidian, Confluence)
  • Универсальность: код, презентации, анализ, гипотезы
  • Шаринг через git
  • Чем круче модель — тем меньше тулинга нужно

### Слайд 20 — «Ссылки»
- Заголовок: «Ссылки»
- Список (кликабельные ссылки):
  • Backlog.md — github.com/MrLesk/Backlog.md
  • Ralph (оригинал) — github.com/snarktank/ralph
  • Backlog Ralph Loop — github.com/dddpaul/ralph
  • Dev Containers — containers.dev
  • Ralph idea — ghuntley.com/ralph

Commit: `09f5693` - task-4: Act 3 slides — Security, Conclusions, Links

Implemented 6 slides for Act 3: divider (slide 15), three security levels (slide 16), devcontainer details (slide 17), demo placeholder (slide 18), pros/cons summary (slide 19), links (slide 20). All 20 slides generate correctly. Consistent Ocean Gradient theme throughout.
<!-- SECTION:NOTES:END -->
