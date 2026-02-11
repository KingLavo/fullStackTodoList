import { Router } from 'express';
const router:Router = Router(); 
import { getAllTodos, createTodo, deleteTodo, updatedTodo } from '../controllers/todoControllers'; 
import { AuthRequest } from '../middleware/AuthReqMiddleWare';

// middleware for all routes in the todo router
router.use( AuthRequest );

//get all todos
router.get('/',  getAllTodos);

//post a todo
router.post('/',  createTodo );

//delete a todo
router.delete('/:id', deleteTodo );

//update a todo
router.put('/:id', updatedTodo );

export default router;

