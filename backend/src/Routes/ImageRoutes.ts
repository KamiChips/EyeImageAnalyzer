import express from 'express';
import { uploadImage, updateImage, deleteImage, getAllImages, getImageById, getImageByKeyId, getImageByUserId } from '../Controllers/ImageController.js';
import { protect, protectActive } from '../Middlewares/authMiddleware.js';

const router = express.Router();

router.use(protect); // Apply authentication middleware to all routes
router.use(protectActive);

router.get('/images', getAllImages);
router.post('/upload-image', uploadImage);
router.get('/image/:id', getImageById);
router.get('/images/user/:id', getImageByUserId);
router.get('/images/key/:id', getImageByKeyId);
router.delete('/image/:id', deleteImage);
router.put('/image/:id', updateImage);

export default router;