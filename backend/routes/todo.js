// routes/todo.js
import { Router } from 'express';
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  toggleTodo,
  deleteTodo
} from '../controllers/todoController.js';
import { authenticate } from '../middleware/auth.js';
import { validateTodo } from '../utils/validation.js';

const router = Router();

// All todo routes require authentication
router.use(authenticate);

// GET all todos for authenticated user
router.get('/', getAllTodos);

// GET single todo by ID
router.get('/:id', getTodoById);

// POST create new todo
router.post('/', validateTodo, createTodo);

// PUT update todo
router.put('/:id', validateTodo, updateTodo);

// PATCH toggle todo completion
router.patch('/:id/toggle', toggleTodo);

// DELETE todo
router.delete('/:id', deleteTodo);

export default router;