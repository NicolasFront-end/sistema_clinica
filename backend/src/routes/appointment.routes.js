import express from 'express';
import { createAppointment, listAppointments } from '../controllers/appointment.controller.js';
import { authMiddleware } from '../middlewares/auth.js';

const router = express.Router();

router.post('/', authMiddleware, createAppointment);
router.get('/', authMiddleware, listAppointments);

export default router;
