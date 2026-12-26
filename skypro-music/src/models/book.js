import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 100,
  },
  author: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 100,
  },
  year: {
    type: Number,
    required: true,
    min: 1450,
    max: 2100,
  },
});

export default mongoose.model('book', bookSchema);
