import express from 'express';
import { createRole, deleteRole, getAllRoles, getRoleById, updateRole } from '../Controllers/RoleController.js';
import { protect,protectAdmin, protectActive } from '../Middlewares/authMiddleware.js';

const router = express.Router();

router.use(protect); // Apply authentication middleware to all routes
router.use(protectActive);
router.use(protectAdmin); // Apply admin protection middleware to all routes

router.get('/roles', getAllRoles);
router.post('/role', createRole);
router.get('/role/:id', getRoleById);
router.delete('/role/:id', deleteRole);
router.put('/role/:id', updateRole);

export default router;