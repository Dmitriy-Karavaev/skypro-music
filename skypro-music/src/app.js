import 'dotenv/config';

import express from 'express';
import mongoose from 'mongoose';
import cors from './middlewares/cors.js';
import errorHandler from './middlewares/error.js';
import routes from './routes/index.js';

const { PORT = 3005, DB_ADDRESS = 'mongodb://127.0.0.1:27017/homeworkdb' } = process.env;

const app = express();

mongoose.connect(DB_ADDRESS);

app.use(express.json());
app.use(cors);

app.use(routes);

// маршрута нет — отвечаем 404
app.use((req, res) => {
  res.status(404).send({ message: 'Ресурс не найден' });
});

// централизованный обработчик ошибок — всегда последним
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://127.0.0.1:${PORT}`);
});