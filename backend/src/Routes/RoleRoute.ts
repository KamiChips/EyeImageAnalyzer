import express from 'express';
import { createRole, deleteRole, getAllRoles, getRoleById, updateRole } from '../Controllers/RoleController.js';

const router = express.Router();

router.get('/roles', getAllRoles);
router.post('/role', createRole);
router.get('/role/:id', getRoleById);
router.delete('/role/:id', deleteRole);
router.put('/role/:id', updateRole);

export default router;