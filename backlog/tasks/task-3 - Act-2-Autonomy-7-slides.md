---
id: TASK-3
title: 'Act 2: Autonomy (7 slides)'
status: To Do
assignee: []
created_date: '2026-02-28 15:38'
updated_date: '2026-02-28 15:44'
labels: []
dependencies:
  - TASK-2
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Добавить в generate-slides.js слайды Акта 2. Разделитель 'Автономность'. 6 контентных слайдов: (1) Хочется автономности — запуск из консоли, YOLO mode, Open Code, нужна обвязка. (2) Подходы — SDD/spec-kit vs Ralph loop, принцип clean agent per task. (3) Оригинальный Ralph — PRD в JSON, bash loop, progress.txt, плагин нарушает принцип. (4) Backlog+Ralph — мотивация объединения, компоненты ralph.sh/CLAUDE.md/skills/.devcontainer. (5) Анатомия ralph.sh — шаги цикла, поддержка --tool/--model/--devcontainer, псевдокод. (6) DEMO заглушка — Ralph Loop. Тема Ocean Gradient, смешанный язык RU+EN.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Слайд-разделитель Акт 2 с заголовком, визуально отличается от контентных
- [ ] #2 Слайд 'Хочется автономности' с проблемой и вариантами
- [ ] #3 Слайд 'Подходы' со сравнением SDD и Ralph loop
- [ ] #4 Слайд 'Оригинальный Ralph' со схемой работы и ссылками
- [ ] #5 Слайд 'Backlog + Ralph' с компонентами и мотивацией
- [ ] #6 Слайд 'Анатомия ralph.sh' с псевдокодом или блок-схемой
- [ ] #7 Демо-слайд с крупным DEMO и списком примеров
- [ ] #8 Скрипт запускается без ошибок и генерирует .pptx файл
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
## Детальное содержание слайдов

### Слайд 8 — Разделитель «Акт 2: Автономность»
- Фон: сплошной Primary (065A82) или Accent (21295C)
- Крупный белый заголовок по центру: «Автономность»
- Визуально отличается от контентных слайдов (темный фон)

### Слайд 9 — «Хочется автономности»
- Заголовок: «Хочется автономности»
- Тезисы:
  • Цель: запустить разработку из консоли, уйти, вернуться к результату
  • Агент получает ТЗ и выполняет задачу end-to-end
  • Варианты:
    — Claude Code + --dangerously-skip-permissions (YOLO mode)
    — Open Code — вообще не спрашивает разрешений
  • Проблема: нужна обвязка — задачи, память, контроль прогресса

### Слайд 10 — «Подходы к автономности»
- Заголовок: «Подходы к автономности»
- Два блока (два столбца или сравнение):
  • SDD / spec-kit (GitHub):
    — Спецификация → Планирование → Имплементация
    — Форсит правильный подход
    — github.com/github/spec-kit
  • Ralph loop (ghuntley):
    — Bash-цикл, один агент на одну задачу
    — Чистый контекст каждый раз
    — Ключевой принцип: clean agent per task

### Слайд 11 — «Оригинальный Ralph»
- Заголовок: «Оригинальный Ralph»
- Тезисы:
  • PRD в JSON-формате с задачами и статусами
  • Bash loop: агент стартует → берет задачу → выполняет e2e → обновляет статус → пишет progress.txt → умирает
  • Цикл запускает нового агента с чистым контекстом
  • Из коробки: скрипт, скилы для PRD, CLAUDE.md
  • Плагин Ralph Wiggum нарушает главный принцип — работает в диалоговом режиме
- Ссылки: github.com/snarktank/ralph, ghuntley.com/ralph

### Слайд 12 — «Backlog + Ralph = Backlog Ralph Loop»
- Заголовок: «Backlog + Ralph = Backlog Ralph Loop»
- Мотивация: зачем кастомайзить progress.txt, если есть Backlog.md?
- Компоненты (список или схема):
  • ralph.sh — основной агентский цикл
  • CLAUDE.md — инструкции для агента (lifecycle, правила, code review)
  • skills/ — ralph-init, ralph-prd, ralph-backlog
  • .devcontainer/ — сборка контейнера для безопасного запуска
- Ссылка: github.com/dddpaul/ralph

### Слайд 13 — «Анатомия ralph.sh»
- Заголовок: «Анатомия ralph.sh»
- Псевдокод или блок-схема цикла:
  for i in 1..MAX_ITERATIONS:
    todos = backlog task list -s 'To Do'
    if no todos → exit 'All tasks complete\!'
    prompt = 'MODE: autonomous' + instructions
    run claude --dangerously-skip-permissions --print
    if output contains '<promise>COMPLETE</promise>' → exit
  done
- Поддерживаемые опции:
  • --tool amp|claude
  • --model (default: claude-opus-4-6)
  • --devcontainer

### Слайд 14 — DEMO «Ralph Loop»
- Фон: Secondary (1C7293) или другой отличающийся
- Крупная надпись: DEMO (60-72pt bold, белый)
- Подзаголовок: «Ralph Loop в действии»
- Список примеров:
  • Продолжение разработки игры с новыми тасками
  • Создание epub-читалки по описанию
  • Создание этой презентации
<!-- SECTION:NOTES:END -->
