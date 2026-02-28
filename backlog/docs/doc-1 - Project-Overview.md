---
id: doc-1
title: Project Overview
type: overview
created_date: '2026-02-28 15:37'
---

## Goal

Создать pptx-презентацию (~20 слайдов) про автономную агентскую разработку с Backlog.md и Ralph Loop. Три акта: управление знаниями, автономность, безопасность.

## Tech Stack

- PptxGenJS (через pptx skill) для генерации .pptx
- Node.js для запуска скрипта генерации
- Тема: Ocean Gradient — Primary `065A82`, Secondary `1C7293`, Accent `21295C`

## Architecture

Один Node.js скрипт (`generate-slides.js`) создает все слайды через PptxGenJS API. Слайды группируются по актам. Результат — файл .pptx в корне проекта.

## Scope

**In scope:** 20 слайдов (17 контентных + 3 разделителя), тема Ocean Gradient, смешанный язык (RU текст + EN термины), демо-заглушки.

**Out of scope:** анимации, speaker notes, скриншоты, PDF-версия, подробный код.

## Task Dependency Graph

1. TASK-1: Setup скрипта + титульный слайд (фундамент)
2. TASK-2: Акт 1 — Память и знания (6 слайдов) → зависит от TASK-1
3. TASK-3: Акт 2 — Автономность (7 слайдов) → зависит от TASK-2
4. TASK-4: Акт 3 — Безопасность + Итоги + Ссылки (6 слайдов) → зависит от TASK-3

## PRD

См. `tasks/prd-presentation.md`
