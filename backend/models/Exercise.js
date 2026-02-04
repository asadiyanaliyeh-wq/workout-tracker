// models/Exercise.js
const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    enum: ['قدرتی', 'کاردیو', 'انعطاف‌پذیری', 'تعادلی', 'سایر'],
    required: true
  },
  muscleGroup: {
    type: String,
    enum: ['سینه', 'پشت', 'پا', 'شانه', 'بازو', 'شکم', 'کامل بدن', 'سایر'],
    required: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null 
  }
}, { timestamps: true });

module.exports = mongoose.model('Exercise', exerciseSchema);