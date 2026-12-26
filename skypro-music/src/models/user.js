import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30,
  },
  avatar: {
    type: String,
    required: true,
    validate: {
      validator: (v) => /^https?:\/\/\S+#?$/.test(v),
      message: 'Ссылка на аватар должна начинаться с http:// или https://',
    },
  },
});

export default mongoose.model('user', userSchema);
