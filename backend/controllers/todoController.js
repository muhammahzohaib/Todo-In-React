// controllers/todoController.js
import Todo from '../models/todo.js';

/**
 * @desc    Get all todos for authenticated user
 * @route   GET /api/todos
 * @access  Private
 */
export const getAllTodos = async (req, res) => {
  try {
    // Filter todos by userId - users can only see their own todos
    const todos = await Todo.find({ userId: req.userId }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (error) {
    console.error('Get all todos error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch todos. Please try again.'
    });
  }
};

/**
 * @desc    Get single todo by ID
 * @route   GET /api/todos/:id
 * @access  Private
 */
export const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findOne({ 
      _id: req.params.id,
      userId: req.userId // Ensure todo belongs to authenticated user
    });
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found or you do not have permission to access it.'
      });
    }
    
    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    console.error('Get todo by ID error:', error);
    
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid todo ID format.'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to fetch todo. Please try again.'
    });
  }
};

/**
 * @desc    Create a new todo
 * @route   POST /api/todos
 * @access  Private
 */
export const createTodo = async (req, res) => {
  try {
    const { todo: todoText, completed } = req.body;

    // Validate required fields
    if (!todoText || todoText.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Todo text is required'
      });
    }

    // Create todo with userId from authenticated user
    const todo = new Todo({
      todo: todoText.trim(),
      completed: completed || false,
      userId: req.userId // Link todo to authenticated user
    });

    const newTodo = await todo.save();
    
    res.status(201).json({
      success: true,
      message: 'Todo created successfully',
      data: newTodo
    });
  } catch (error) {
    console.error('Create todo error:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: messages
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to create todo. Please try again.'
    });
  }
};

/**
 * @desc    Update a todo
 * @route   PUT /api/todos/:id
 * @access  Private
 */
export const updateTodo = async (req, res) => {
  try {
    const { todo: todoText, completed } = req.body;
    
    // Find todo and ensure it belongs to authenticated user
    const todo = await Todo.findOne({
      _id: req.params.id,
      userId: req.userId
    });
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found or you do not have permission to update it.'
      });
    }

    // Update fields if provided
    if (todoText !== undefined) {
      if (todoText.trim() === '') {
        return res.status(400).json({
          success: false,
          message: 'Todo text cannot be empty'
        });
      }
      todo.todo = todoText.trim();
    }
    
    if (completed !== undefined) {
      todo.completed = completed;
    }

    const updatedTodo = await todo.save();
    
    res.json({
      success: true,
      message: 'Todo updated successfully',
      data: updatedTodo
    });
  } catch (error) {
    console.error('Update todo error:', error);
    
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid todo ID format.'
      });
    }
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: messages
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to update todo. Please try again.'
    });
  }
};

/**
 * @desc    Toggle todo completion status
 * @route   PATCH /api/todos/:id/toggle
 * @access  Private
 */
export const toggleTodo = async (req, res) => {
  try {
    // Find todo and ensure it belongs to authenticated user
    const todo = await Todo.findOne({
      _id: req.params.id,
      userId: req.userId
    });
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found or you do not have permission to update it.'
      });
    }

    // Toggle completion status
    todo.completed = !todo.completed;
    const updatedTodo = await todo.save();
    
    res.json({
      success: true,
      message: 'Todo status toggled successfully',
      data: updatedTodo
    });
  } catch (error) {
    console.error('Toggle todo error:', error);
    
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid todo ID format.'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to toggle todo. Please try again.'
    });
  }
};

/**
 * @desc    Delete a todo
 * @route   DELETE /api/todos/:id
 * @access  Private
 */
export const deleteTodo = async (req, res) => {
  try {
    // Find and delete todo, ensuring it belongs to authenticated user
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'Todo not found or you do not have permission to delete it.'
      });
    }

    res.json({
      success: true,
      message: 'Todo deleted successfully',
      data: { deletedTodo: todo }
    });
  } catch (error) {
    console.error('Delete todo error:', error);
    
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid todo ID format.'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to delete todo. Please try again.'
    });
  }
};