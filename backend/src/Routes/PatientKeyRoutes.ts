import express from 'express';
import { createPatientKey, updatePatientKey, deletePatientKey, getAllPatientsKeys, getPatientKeyById } from '../Controllers/PatientKeyController.js';
import { protect } from '../Middlewares/authMiddleware.js';

const router = express.Router();

router.use(protect); // Apply authentication middleware to all routes

router.get('/keys', getAllPatientsKeys);
router.post('/key', createPatientKey);
router.get('/key/:id', getPatientKeyById);
router.delete('/key/:id', deletePatientKey);
router.put('/key/:id', updatePatientKey);

export default router;