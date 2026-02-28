import Todo from '../models/todo.js';

// Create a new Todo
export const createTodo = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const newTodo = new Todo({
            title,
            description,
            user: req.user
        });

        const savedTodo = await newTodo.save();
        res.status(201).json(savedTodo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get all Todos for the logged in user
export const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({ user: req.user }).sort({ createdAt: -1 });
        res.json(todos);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update an existing Todo
export const updateTodo = async (req, res) => {
    try {
        const { title, description, completed } = req.body;
        const todoId = req.params.id;

        const todo = await Todo.findOne({ _id: todoId, user: req.user });
        if (!todo) {
            return res.status(404).json({ message: 'Todo not found or unauthorized' });
        }

        if (title !== undefined) todo.title = title;
        if (description !== undefined) todo.description = description;
        if (completed !== undefined) todo.completed = completed;

        const updatedTodo = await todo.save();
        res.json(updatedTodo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete a Todo
export const deleteTodo = async (req, res) => {
    try {
        const todoId = req.params.id;
        const deletedTodo = await Todo.findOneAndDelete({ _id: todoId, user: req.user });

        if (!deletedTodo) {
            return res.status(404).json({ message: 'Todo not found or unauthorized' });
        }

        res.json({ message: 'Todo deleted successfully', deletedTodo });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
