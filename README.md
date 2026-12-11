# Портфолио

Стартовый проект на Next.js App Router и TypeScript. Главная использует Tailwind CSS, кнопку shadcn/ui и небольшую анимацию Framer Motion с поддержкой системной настройки уменьшенного движения.

## Локальный запуск

Для разработки подойдёт Node.js 24 и npm.

```sh
npm ci
npm run dev
```

Откройте [localhost:3000](http://localhost:3000). Текст и ссылку профиля можно изменить в `src/app/page.tsx`, цвета и типографику — в `src/app/globals.css`.

## Проверки

```sh
npm run lint
npm run build
```

## shadcn/ui и MCP

Чтобы добавить компонент из реестра, выполните, например, `npx shadcn add card`. Компоненты сохраняются в `src/components/ui`.

Настройки MCP для Codex находятся в `.codex/config.toml`. После `npm ci` откройте проект в доверенном рабочем пространстве Codex. Если чат был открыт до установки, перезапустите Codex. Команда `codex mcp get shadcn` показывает конфигурацию сервера.
