# 🐳 Инструкции по Docker

## Сборка и запуск с Docker

### Вариант 1: Docker Compose (рекомендуется)

```bash
# Сборка и запуск одной командой
docker-compose up --build

# Запуск в фоновом режиме
docker-compose up -d --build

# Остановка
docker-compose down
```

### Вариант 2: Обычный Docker

```bash
# Сборка образа
docker build -t hogwarts-stats .

# Запуск контейнера
docker run -p 8080:80 --name hogwarts-app hogwarts-stats

# Запуск в фоновом режиме
docker run -d -p 8080:80 --name hogwarts-app hogwarts-stats

# Остановка и удаление контейнера
docker stop hogwarts-app
docker rm hogwarts-app
```

## Доступ к приложению

После запуска приложение будет доступно по адресу: **http://localhost:8080**

## Особенности Docker образа

- **Многоэтапная сборка** для минимального размера образа
- **nginx:alpine** базовый образ (~40MB)
- **Оптимизированная конфигурация nginx**:
  - Gzip сжатие
  - Кэширование статических файлов
  - Поддержка SPA маршрутизации
  - Заголовки безопасности

## Переменные окружения

В `docker-compose.yml` можно настроить:

```yaml
environment:
  - NODE_ENV=production
  - API_URL=https://hp-api.onrender.com/api  # Если нужно переопределить API
```

## Логи

Просмотр логов:

```bash
# Docker Compose
docker-compose logs -f

# Обычный Docker
docker logs -f hogwarts-app
```

## Очистка

```bash
# Удаление контейнеров и образов
docker-compose down --rmi all

# Очистка неиспользуемых образов
docker image prune -a
```
