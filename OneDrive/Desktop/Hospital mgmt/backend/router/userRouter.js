import express from 'express';
import { patientRegister } from '../controller/userController.js';
import { login } from '../controller/userController.js';
import { addNewAdmin } from '../controller/userController.js'; 
import { isAdminAuthenticated, isPatientAuthenticated} from '../middlewares/auth.js';
import { catchAsyncErrors } from '../middlewares/catchAsyncErrors.js';

const router = express.Router();

router.post('/patient/register', patientRegister);
router.post('/login', login);
router.post('/admin/addnew', isAdminAuthenticated, addNewAdmin);

export default router;