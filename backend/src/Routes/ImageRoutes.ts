import express from 'express';
import { createImage, updateImage, deleteImage, getAllImages, getImageById, getImageByKeyId, getImageByUserId } from '../Controllers/ImageController.js';

const router = express.Router();

router.get('/images', getAllImages);
router.post('/image', createImage);
router.get('/image/:id', getImageById);
router.get('/images/user/:id', getImageByUserId);
router.get('/images/key/:id', getImageByKeyId);
router.delete('/image/:id', deleteImage);
router.put('/image/:id', updateImage);

export default router;