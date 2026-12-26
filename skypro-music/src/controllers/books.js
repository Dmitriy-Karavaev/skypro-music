import Book from '../models/book.js';

const getBooks = (req, res) => {
  Book.find({})
    .then((books) => res.send({ data: books }))
    .catch(() => res.status(500).send({ message: 'На сервере произошла ошибка' }));
};

const getBookById = (req, res) => {
  Book.findById(req.params.bookId)
    .then((book) => {
      if (!book) {
        return res.status(404).send({ message: 'Книга по указанному id не найдена' });
      }
      return res.send({ data: book });
    })
    .catch((err) => {
      if (err.name === 'CastError') {
        return res.status(400).send({ message: 'Некорректный id книги' });
      }
      return res.status(500).send({ message: 'На сервере произошла ошибка' });
    });
};

const createBook = (req, res) => {
  const { name, author, year } = req.body;

  Book.create({ name, author, year })
    .then((book) => res.status(201).send({ data: book }))
    .catch((err) => {
      if (err.name === 'ValidationError') {
        return res.status(400).send({ message: 'Переданы некорректные данные при создании книги' });
      }
      return res.status(500).send({ message: 'На сервере произошла ошибка' });
    });
};

const updateBook = (req, res) => {
  Book.findByIdAndUpdate(req.params.bookId, req.body, { new: true, runValidators: true })
    .then((book) => {
      if (!book) {
        return res.status(404).send({ message: 'Книга по указанному id не найдена' });
      }
      return res.send({ data: book });
    })
    .catch((err) => {
      if (err.name === 'ValidationError') {
        return res.status(400).send({ message: 'Переданы некорректные данные при обновлении книги' });
      }
      return res.status(500).send({ message: 'На сервере произошла ошибка' });
    });
};

const deleteBook = (req, res) => {
  Book.findByIdAndDelete(req.params.bookId)
    .then((book) => {
      if (!book) {
        return res.status(404).send({ message: 'Книга по указанному id не найдена' });
      }
      return res.send({ data: book, message: 'Книга удалена' });
    })
    .catch((err) => {
      if (err.name === 'CastError') {
        return res.status(400).send({ message: 'Некорректный id книги' });
      }
      return res.status(500).send({ message: 'На сервере произошла ошибка' });
    });
};

export { getBooks, getBookById, createBook, updateBook, deleteBook };
