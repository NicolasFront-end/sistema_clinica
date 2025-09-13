<template>
  <div>
    <h2>Agendar Consulta</h2>
    <form @submit.prevent="createAppointment">
      <input v-model="date" type="date" required />
      <input v-model="time" type="time" required />
      <input v-model="reason" placeholder="Motivo" required />
      <input v-model="city" placeholder="Cidade" required />
      <button type="submit">Agendar</button>
    </form>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  data() {
    return {
      date: '',
      time: '',
      reason: '',
      city: ''
    };
  },
  methods: {
    async createAppointment() {
      try {
        const token = localStorage.getItem('token');
        await axios.post('http://localhost:5000/api/appointments', {
          date: this.date,
          time: this.time,
          reason: this.reason,
          city: this.city
        }, { headers: { Authorization: `Bearer ${token}` } });
        alert('Consulta agendada!');
      } catch (err) {
        alert('Erro ao agendar: ' + err.response.data.error);
      }
    }
  }
};
</script>
