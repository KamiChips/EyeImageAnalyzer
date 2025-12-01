import express from 'express';
import { revokeRole, assignRoleToUser, getUserRoles, getRoleUsers } from '../Controllers/UserRoleController.js';
import { protect, protectAdmin } from '../Middlewares/authMiddleware.js';

const router = express.Router();

router.use(protect); // Apply authentication middleware to all routes
router.use(protectAdmin); // Apply admin protection middleware to all routes

router.post('/assignRole', assignRoleToUser);
router.get('/user/roles/:id', getUserRoles);
router.get('/roles/users/:id', getRoleUsers);
router.delete('/user/roles/:user_id/:role_id', revokeRole);


export default router;