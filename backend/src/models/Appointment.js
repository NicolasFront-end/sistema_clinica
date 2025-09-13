import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  durationMin: { type: Number, default: 30 },
  reason: { type: String, required: true },
  city: { type: String, required: true },
  weatherAlert: { type: String }
}, { timestamps: true });

export default mongoose.model('Appointment', appointmentSchema);
