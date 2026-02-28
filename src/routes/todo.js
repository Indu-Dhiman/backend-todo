import express from 'express';
import { createTodo, getTodos, updateTodo, deleteTodo } from '../controllers/todo.js';
import auth from '../middlewares/auth.js';

const router = express.Router();

router.use(auth);


router.post('/', createTodo);
router.get('/', getTodos);
router.put('/:id', updateTodo);
router.delete('/:id', deleteTodo);

export default router;
