# BlooM Fullstack

## Запуск
1. Скопируйте `.env.example` в `.env` и заполните секреты.
2. Выполните `docker compose up --build`.
3. Фронтенд: http://localhost ; API health: http://localhost:8000/api/health/ ; Django admin: http://localhost:8000/admin/.

## Реализовано
- Django + Django REST Framework.
- Регистрация, JWT-вход, профиль пользователя.
- PostgreSQL через Docker Compose (SQLite для локальных тестов).
- CRUD растений, изолированный по владельцу.
- Приветственное письмо после регистрации и тестовое письмо из профиля через SMTP Mail.ru.
- Docker для frontend/backend + Nginx reverse proxy.
- GitHub Actions: backend tests и production build frontend, deploy hook Render.

## Mail.ru
SMTP: `smtp.mail.ru`, порт `465`, SSL. В `EMAIL_HOST_USER` — полный адрес ящика, в `EMAIL_HOST_PASSWORD` — пароль для внешнего приложения/почтового клиента, если он требуется настройками Mail.ru. Не коммитьте `.env`. Без настроек backend выводит письма в лог консоли.

## API
- POST `/api/auth/register/` — `username,email,password,first_name`
- POST `/api/auth/token/` — JWT по `email,password`
- POST `/api/auth/token/refresh/`
- GET/PATCH `/api/auth/me/`
- POST `/api/auth/email-test/`
- GET/POST `/api/plants/`, GET/PATCH/DELETE `/api/plants/<id>/`
- GET `/api/health/`

## CI/CD и хостинг
GitHub Actions запускает тесты и сборку при PR/push в main. Для автодеплоя добавьте secret `RENDER_DEPLOY_HOOK` в GitHub. Создайте web service и PostgreSQL в Render, затем внесите SMTP и production переменные в Environment. Этот стартовый deploy hook рассчитан на backend; frontend можно опубликовать отдельно на Vercel/Netlify или разместить через Docker/Nginx.

## Перед публичным релизом
Настроить реальные домены/CORS/ALLOWED_HOSTS, HTTPS, подтверждение email, rate limiting, резервные копии. JWT пока хранится в localStorage — для production лучше HttpOnly Secure cookies.
