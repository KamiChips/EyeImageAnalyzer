import express from 'express';
import { signup, deleteUser, getAllUsers, getUserById, updateUser, activateUser, deactivateUser, getAllActiveUsers, getAllUnactiveUsers, login } from '../Controllers/UserController.js';
import { protect } from '../Middlewares/authMiddleware.js';

const router = express.Router();

router.get('/users', protect, getAllUsers);
router.post('/signup', signup);
router.post('/login', login);
router.get('/user/:id', protect, getUserById);
router.delete('/user/:id', protect, deleteUser);
router.put('/user/:id', protect, updateUser);
router.put('/user/activate/:id', protect, activateUser);
router.put('/user/deactivate/:id', protect, deactivateUser);
router.get('/users-active', protect, getAllActiveUsers);
router.get('/users-unactive', protect, getAllUnactiveUsers);

export default router;