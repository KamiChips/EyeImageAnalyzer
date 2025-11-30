import express from 'express';
import { signup, deleteUser, getAllUsers, getUserById, updateUser, activateUser, deactivateUser, getAllActiveUsers, getAllUnactiveUsers, login } from '../Controllers/UserController.js';

const router = express.Router();

router.get('/users', getAllUsers);
router.post('/signup', signup);
router.post('/login', login);
router.get('/user/:id', getUserById);
router.delete('/user/:id', deleteUser);
router.put('/user/:id', updateUser);
router.put('/user/activate/:id', activateUser);
router.put('/user/deactivate/:id', deactivateUser);
router.get('/users-active', getAllActiveUsers);
router.get('/users-unactive', getAllUnactiveUsers);

export default router;