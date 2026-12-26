## Backend (REST API)

Сервер на Express.js с базой данных MongoDB (mongoose) находится в папке `src`.

### Стек
- Node.js, Express.js
- MongoDB, mongoose
- nodemon — режим разработки
- dotenv — конфигурация через .env

### Запуск сервера
Файл `.env` создаётся по образцу `.env.example`. Перед запуском должна работать MongoDB (mongod).

```bash
npm run server
