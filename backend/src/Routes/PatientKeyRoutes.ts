import express from 'express';
import { createPatientKey, updatePatientKey, deletePatientKey, getAllPatientsKeys, getPatientKeyById } from '../Controllers/PatientKeyController.js';

const router = express.Router();

router.get('/keys', getAllPatientsKeys);
router.post('/key', createPatientKey);
router.get('/key/:id', getPatientKeyById);
router.delete('/key/:id', deletePatientKey);
router.put('/key/:id', updatePatientKey);

export default router;