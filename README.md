# Практические работы по UX/UI-лендингу

Проект: интерактивная посадочная страница онлайн-курса «UX/UI-дизайн с нуля».

## Структура

- `ПР1/` - wireframe / прототип посадочной страницы.
- `ПР2/` - HTML/CSS-версия без JavaScript.
- `ПР3/` - версия с JavaScript-интерактивностью.
- `ПР4/` - финальная интерактивная посадочная страница.

## Figma

Итоговая копия сайта в Figma:

https://www.figma.com/design/PpjXs9ndP1B0TgPRB0nE2A?node-id=5-2

## Локальный запуск

Финальный сайт можно открыть напрямую:

```text
ПР4/index.html
```

Или через локальный сервер:

```bash
python -m http.server 8000 -d ПР4
```

После запуска сайт будет доступен по адресу:

```text
http://localhost:8000
```

## Деплой на GitHub Pages

Workflow `.github/workflows/pages.yml` публикует папку `ПР4` на GitHub Pages при push в ветку `main`.
