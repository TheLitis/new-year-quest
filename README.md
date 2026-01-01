# new-year-quest

Интерактивный новогодний адвент-квест на 24 дня. Открывай задания, проходи
мини-игры, собирай достижения и делись прогрессом.

## Особенности

- 24 дня с состояниями locked / available / completed
- таймер до Нового года, переключение темы и режим reduce motion
- три типа заданий: riddle, memory, find-easter-egg
- достижения и share card (PNG из canvas)
- локальный прогресс в localStorage, debug режим `?unlocked=1`
- e2e тесты Playwright и CI workflow

## Скриншоты (placeholders)

![Home](docs/screenshots/home.svg)
![Day](docs/screenshots/day.svg)
![Achievements](docs/screenshots/achievements.svg)
![Share Card](docs/screenshots/share-card.svg)

## Запуск

```bash
npm install
npm run dev
```

Открой `http://localhost:3000`.

## Сборка

```bash
npm run build
npm run start
```

## Тесты

```bash
npm run test:e2e
```

## Как добавить новый день

1. Создай JSON-файл `src/quests/day-XX.json`.
2. Добавь импорт и запись в `src/quests/index.ts`.
3. Используй один из типов:

```json
{
  "day": 1,
  "title": "Название",
  "type": "riddle",
  "intro": "Короткое вступление.",
  "riddle": "Текст загадки",
  "hint": "Подсказка",
  "salt": "nyq-2026-day01",
  "answerHash": "sha256(salt:normalizedAnswer)",
  "reward": {
    "title": "Награда",
    "message": "Поздравление"
  }
}
```

Для `memory` добавь `prompt` и `pairs` (4-6 элементов). Для
`find-easter-egg` добавь `prompt`.

### Хеш для riddles

Ответ нормализуется как `trim().toLowerCase()` + сжатие пробелов. Пример
команды для хеша:

```bash
node -e "const crypto=require('crypto');const normalize=v=>v.trim().toLowerCase().replace(/\\s+/g,' ');const salt='nyq-2026-day01';const answer='snow';const hash=crypto.createHash('sha256').update(salt+':'+normalize(answer)).digest('hex');console.log(hash);"
```

## Деплой на Vercel

1. Импортируй репозиторий в Vercel.
2. Фреймворк: Next.js, билд-команда: `npm run build`.
3. Deploy.

## Полезно

- Debug режим: `?unlocked=1`
- Прогресс хранится в `localStorage` под ключом `nyq-progress-v1`
