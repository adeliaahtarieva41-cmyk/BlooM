# Проект BlooM

Fullstack веб-приложение с клиентской частью на React/Vite и серверной частью на Django и PostgreSQL.

## Технологии
- Frontend: React, Vite, React Router DOM v6, CSS3
- Backend: Django (REST API), PostgreSQL 16
- Инфраструктура: Nginx, Docker и Docker Compose

## Структура проекта
- `backend/` — серверная часть (Django, API, миграции)
- `frontend/` — клиентская часть (React, Vite, CSS)
- `.env.example` — пример переменных окружения
- `docker-compose.yml` — конфигурация запуска `db`, `backend` и `frontend`
- `README.md` — описание и инструкция по запуску

## Запуск через Docker (рекомендуется)
1. Клонируйте репозиторий и перейдите в папку проекта:
   ```bash
   git clone [https://github.com/adeliaahtarieva41-cmyk/north-form.git](https://github.com/adeliaahtarieva41-cmyk/north-form.git)
   cd north-form
   ```
2. Создайте файл `.env` на основе примера:
   ```bash
   cp .env.example .env
   ```
   (в Windows PowerShell: `Copy-Item .env.example .env`)
3. Запустите все сервисы:
   ```bash
   docker compose up -d --build
   ```
4. Проверьте статус контейнеров:
   ```bash
   docker compose ps
   ```

После запуска проект доступен по адресам:
- Frontend: `http://localhost`
- Backend API: `http://localhost:8000/api/`
- Django Admin: `http://localhost:8000/admin/`

Полезные команды Docker:
```bash
docker compose logs -f backend frontend
docker compose exec backend python manage.py migrate
docker compose up -d --build
docker compose stop
```

## Локальный запуск (без Docker)

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Проект будет доступен по адресу `http://localhost:5173`. Сборка для продакшена: `npm run build` (результат в папке `dist`).

### Backend
```bash
cd backend
python manage.py runserver
```
(предварительно активируйте виртуальное окружение `.venv` и установите зависимости). Сервер будет доступен по адресу `http://127.0.0.1:8000/`.