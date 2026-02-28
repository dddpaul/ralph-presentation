---
id: TASK-1
title: Setup pptx generation script + title slide
status: Done
assignee:
  - '@claude'
created_date: '2026-02-28 15:37'
updated_date: '2026-02-28 15:53'
labels: []
dependencies: []
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Создать Node.js скрипт generate-slides.js с PptxGenJS. Настроить тему Ocean Gradient (Primary 065A82, Secondary 1C7293, Accent 21295C). Создать титульный слайд: заголовок 'Backlog + Ralph Loop: автономная агентская разработка', подзаголовок с описанием темы. Использовать pptx skill. Формат 16:9.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Файл generate-slides.js создан в корне проекта
- [x] #2 PptxGenJS установлен (package.json + node_modules)
- [x] #3 Тема Ocean Gradient применена: Primary 065A82, Secondary 1C7293, Accent 21295C
- [x] #4 Титульный слайд содержит заголовок и подзаголовок
- [x] #5 Скрипт запускается без ошибок и генерирует .pptx файл
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
## Детальное содержание слайдов

### Общие настройки презентации
- Формат: 16:9
- Тема: Ocean Gradient
  - Primary: 065A82 (deep blue) — основной цвет фона разделителей и акцентов
  - Secondary: 1C7293 (teal) — дополнительный цвет для элементов
  - Accent: 21295C (midnight) — цвет заголовков и текста на светлом фоне
- Шрифты: заголовки 36-44pt bold, подзаголовки 20-24pt bold, тело 14-16pt
- Язык: смешанный (русский текст, английские термины и названия инструментов)
- Минимум текста на слайде — только ключевые тезисы

### Слайд 1 — Титульный
- Заголовок: «Backlog + Ralph Loop: автономная агентская разработка»
- Подзаголовок: «Как организовать память, задачи и безопасный автоном для AI-агентов»
- Фон: Primary (065A82) или градиент Primary→Accent
- Белый текст на темном фоне

### Структура разделителей (для последующих задач)
- Фон: сплошной Primary (065A82) или Accent (21295C)
- Крупный белый заголовок по центру
- Визуально отличается от контентных слайдов (контентные — светлый фон, разделители — темный)

### Структура контентных слайдов (для последующих задач)
- Фон: белый или очень светлый
- Заголовок: цвет Accent (21295C), 36-44pt bold
- Текст: темный, 14-16pt
- Акцентные элементы: цвет Primary/Secondary

### Структура DEMO-слайдов (для последующих задач)
- Фон: Secondary (1C7293) или другой отличающийся
- Крупная надпись DEMO по центру, 60-72pt bold
- Под ней — краткий список пунктов показа

Commit: `912174a` - task-1: PptxGenJS slide generation script with title slide

Implemented PptxGenJS slide generation script with Ocean Gradient theme (Primary 065A82, Secondary 1C7293, Accent 21295C). Title slide includes title, subtitle, description, author name, and decorative elements (top bar, left accent bar, bottom bar). Files: generate-slides.js, package.json, package-lock.json.
<!-- SECTION:NOTES:END -->
