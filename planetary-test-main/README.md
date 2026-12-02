# Planetary Solar System Monorepo
## Структура проєкту

```text
planetary-test/
├── apps/
│   ├── web/                 # Вебзастосунок (Next.js + Tailwind CSS v4)
│   └── mobile/              # Мобільний застосунок (Expo + React Native + NativeWind v4)
├── packages/
│   ├── api/                 # @planetary/api — API-клієнт, типи, константи та математика орбіт
│   ├── store/               # @planetary/store — Redux Toolkit store, planetsSlice, типізовані хуки
│   └── config/              # @planetary/config — спільні конфіги TypeScript, ESLint та Prettier
├── .github/
│   └── workflows/
│       └── ci.yml           # CI-пайплайн (npm ci, typecheck, lint)
├── package.json             # Конфігурація npm workspaces та кореневі скрипти
└── package-lock.json
```
## Встановлення залежностей
Клонуйте репозиторій та встановіть залежності **з кореня проєкту**. Завдяки `npm workspaces` усі залежності для `apps/*` та зв'язки між внутрішніми пакетами (`@planetary/api`, `@planetary/store`, `@planetary/ui`, `@planetary/config`) встановляться автоматично:

```bash
git clone [https://github.com/HalynaChuvaieva/planetary-test.git](https://github.com/HalynaChuvaieva/planetary-test.git)
cd planetary-test
npm install
```
## Запуск застосунків
Усі наведені нижче команди виконуються **з кореневої директорії монорепозиторію**.

### 1. Вебверсія (`apps/web` — Next.js)

Запуск у режимі розробки:

```bash
npm run dev:web
```

Після запуску застосунок буде доступний за адресою `http://localhost:3000`.

Продакшн-збірка та локальний запуск зібраної версії:

```bash
npm run build:web
npm run start --workspace=apps/web
```

### 2. Мобільна версія (`apps/mobile` — Expo / React Native)

Запуск Metro Bundler у режимі розробки:

```bash
npm run dev:mobile
```

Додаткові режими запуску:

- **З очищенням кешу Metro** (рекомендовано при першому запуску або після змін у конфігурації NativeWind / Tailwind):
  ```bash
  npm run dev:mobile -- -c
  ```
- **Через тунель** (якщо смартфон і комп'ютер у різних мережах або локальний порт блокується брандмауером):
  ```bash
  npm run dev:mobile -- --tunnel
  ```
- **Запуск на Android-емуляторі або iOS-симуляторі:**
  ```bash
  npm run android --workspace=apps/mobile
  npm run ios --workspace=apps/mobile
  ```

#### Відкриття на фізичному пристрої (Expo Go)

1. Підключіть смартфон і комп'ютер до однієї Wi-Fi мережі (або використовуйте режим `--tunnel`).
2. Для **iOS**: авторизуйтеся в один і той самий акаунт Expo у застосунку **Expo Go** та локально в терміналі командою `npx expo login`.
3. Відскануйте QR-код у терміналі (камерою на iOS або через сканер у Expo Go на Android) чи оберіть проєкт у розділі **Development servers** усередині Expo Go.

## Додаткові команди (перевірка всього монорепозиторію)

```bash
# Перевірка типів TypeScript у всіх apps/* та packages/*
npm run typecheck

# Лінтинг коду (ESLint) по воркспейсах
npm run lint

# Перевірка та автоматичне форматування коду (Prettier)
npm run format:check
npm run format
```
## Деплой
https://planetary-test.vercel.app
