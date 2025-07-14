import express from 'express';
import { patientRegister } from '../controller/userController.js';
import { login } from '../controller/userController.js';
import { catchAsyncErrors } from '../middlewares/catchAsyncErrors.js';

const router = express.Router();

router.post('/patient/register', patientRegister);
router.post('/login', login);

export default router;