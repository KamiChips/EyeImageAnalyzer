import express from 'express';
import { signup, deleteUser, getAllUsers, getUserById, updateUser, activateUser, deactivateUser, getAllActiveUsers, getAllUnactiveUsers, login } from '../Controllers/UserController.js';
import { protect, protectAdmin, protectActive } from '../Middlewares/authMiddleware.js';

const router = express.Router();

router.use(protectActive);

router.put('/user/:id', protect, updateUser);

router.get('/users', protect, protectAdmin, getAllUsers);
router.get('/user/:id', protect, protectAdmin, getUserById);
router.delete('/user/:id', protect, protectAdmin, deleteUser);
router.put('/user/activate/:id', protect, protectAdmin, activateUser);
router.put('/user/deactivate/:id', protect, protectAdmin, deactivateUser);
router.get('/users-active', protect, protectAdmin, getAllActiveUsers);
router.get('/users-unactive', protect, protectAdmin, getAllUnactiveUsers);

export default router;