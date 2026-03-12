const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required']
  },
  author: {
    type: String,
    required: [true, 'Author is required']
  },
  isbn: {
    type: String,
    required: [true, 'ISBN is required'],
    unique: true
  },
  genre: {
    type: String,
    required: [true, 'Genre is required']
  },
  publisher: {
    type: String,
    required: [true, 'Publisher is required']
  },
  publicationYear: {
    type: Number
  },
  totalCopies: {
    type: Number,
    required: [true, 'Total copies is required'],
    min: [0, 'Total copies must be a positive number']
  },
  availableCopies: {
    type: Number,
    min: [0, 'Available copies cannot be negative']
  },
  shelfLocation: {
    type: String
  },
  bookType: {
    type: String,
    enum: ['Reference', 'Circulating'],
    default: 'Circulating'
  },
  status: {
    type: String,
    enum: ['Available', 'Checked Out'],
    default: 'Available'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);
