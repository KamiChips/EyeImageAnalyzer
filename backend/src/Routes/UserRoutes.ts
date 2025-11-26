import express from 'express';
import { createUser, deleteUser, getAllUsers, getUserById, updateUser } from '../Controllers/UserController.js';

const router = express.Router();

router.get('/users', getAllUsers);
router.post('/user', createUser);
router.get('/user/:id', getUserById);
router.delete('/user/:id', deleteUser);
router.put('/user/:id', updateUser);

export default router;