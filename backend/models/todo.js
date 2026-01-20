// models/todo.js
import { Schema, model } from 'mongoose';

const todoSchema = new Schema({
  todo: {
    type: String,
    required: [true, "Todo text is required"],
    trim: true, // removes extra spaces
    minlength: [1, "Todo must be at least 1 character"],
    maxlength: [200, "Todo cannot exceed 200 characters"]
  },
  completed: {
    type: Boolean,
    required: [true, "Completed status is required"],
    default: false
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true // Index for faster queries
  }
}, {
  timestamps: true,
  // 👇 Reject unknown fields (CRITICAL!)
  strict: true // This ensures ONLY defined fields are accepted
});

export default model('Todo', todoSchema);