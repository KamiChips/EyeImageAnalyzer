import express from 'express';
import { createMask, updateMask, getAllMasksByImageId, getMaskById, deleteMask } from '../Controllers/MaskController.js';
import { protect, protectActive } from '../Middlewares/authMiddleware.js';

const router = express.Router();

router.use(protect); // Apply authentication middleware to all routes
router.use(protectActive);

router.get('/image/masks/:id', getAllMasksByImageId);
router.post('/mask', createMask);
router.get('/mask/:id', getMaskById);
router.put('/mask/:id', updateMask);
router.delete('/mask/:id', deleteMask);

export default router;