import Appointment from '../models/Appointment.js';
import User from '../models/User.js';

export const createAppointment = async (req, res) => {
  const { patient, date, time, durationMin, reason, city, weatherAlert } = req.body;
  try {
    const appointment = await Appointment.create({ patient, date, time, durationMin, reason, city, weatherAlert });
    res.status(201).json(appointment);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const listAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().populate('patient', 'name email');
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
