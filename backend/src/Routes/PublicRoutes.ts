import express from 'express';
import { signup, login } from '../Controllers/UserController.js';
import { assignRoleToUser } from '../Controllers/UserRoleController.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);

// For assigning roles during user signup
router.post('/assignRole', assignRoleToUser);

export default router;