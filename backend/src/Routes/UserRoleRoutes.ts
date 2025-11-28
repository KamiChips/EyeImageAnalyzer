import express from 'express';
import { revokeRole, assignRoleToUser, getUserRoles, getRoleUsers } from '../Controllers/UserRoleController.js';

const router = express.Router();

router.post('/assignRole', assignRoleToUser);
router.get('/user/roles/:id', getUserRoles);
router.get('/roles/users/:id', getRoleUsers);
router.delete('/user/roles/:user_id/:role_id', revokeRole);


export default router;