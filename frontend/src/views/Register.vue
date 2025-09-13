<template>
  <div>
    <h2>Cadastro</h2>
    <form @submit.prevent="registerUser">
      <input v-model="name" type="text" placeholder="Nome" required />
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Senha" required />
      <button type="submit">Cadastrar</button>
    </form>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  data() {
    return { name: '', email: '', password: '' };
  },
  methods: {
    async registerUser() {
      try {
        await axios.post('http://localhost:5000/api/auth/register', {
          name: this.name,
          email: this.email,
          password: this.password
        });
        alert('Cadastro realizado!');
        this.$router.push('/');
      } catch (err) {
        alert('Erro ao cadastrar: ' + err.response.data.error);
      }
    }
  }
};
</script>
