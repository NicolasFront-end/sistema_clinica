<template>
  <div>
    <h2>Painel Administrativo</h2>
    <ul>
      <li v-for="appointment in appointments" :key="appointment._id">
        {{ appointment.date }} - {{ appointment.time }} - {{ appointment.reason }} - {{ appointment.patient.name }}
      </li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  data() {
    return { appointments: [] };
  },
  async created() {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/appointments', { headers: { Authorization: `Bearer ${token}` } });
      this.appointments = res.data;
    } catch (err) {
      alert('Erro ao carregar consultas: ' + err.response.data.error);
    }
  }
};
</script>
