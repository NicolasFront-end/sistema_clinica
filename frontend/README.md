README.md
# 🏥 Sistema de Atendimento Inteligente para Clínicas Médicas  

Aplicação web para **cadastro, login, agendamento de consultas e alertas climáticos**, desenvolvida com **Vue.js (frontend)** e **Node.js + Express (backend)**, integrando APIs externas (ViaCEP e OpenWeatherMap).  

---

## 📌 Funcionalidades  

- Cadastro e login seguro de usuários (**JWT**)  
- Agendamento de consultas com verificação de horário  
- Consulta automática de endereço via **API ViaCEP**  
- Previsão de clima via **API OpenWeatherMap**  
- Painel administrativo com lista de agendamentos  

---

## 🚀 Tecnologias  

**Frontend:**  
- Vue.js 3  
- Vue Router  
- Axios  
- Vite  

**Backend:**  
- Node.js + Express  
- MongoDB + Mongoose  
- JWT (autenticação)  
- Dotenv  

---

## 📂 Estrutura do Projeto  



projeto/
├── backend/ # API Node.js + Express
│ ├── src/
│ │ ├── models/
│ │ ├── routes/
│ │ ├── controllers/
│ │ ├── middlewares/
│ │ └── utils/
│ ├── server.js
│ └── .env.example
├── frontend/ # Aplicação Vue.js
│ ├── src/
│ │ ├── assets/
│ │ ├── components/
│ │ ├── composables/
│ │ ├── router/
│ │ ├── services/
│ │ ├── store/
│ │ ├── views/
│ │ └── App.vue
│ ├── main.js
│ └── .env.example
└── README.md


---

## ⚙️ Como Rodar  

### 🔹 Backend  

```bash
cd backend
npm install
npm run dev


O servidor sobe em: http://localhost:3000

🔹 Frontend
cd frontend
npm install
npm run dev


O app abre em: http://localhost:5173

🌍 APIs Externas

ViaCEP: consulta de endereço pelo CEP → https://viacep.com.br/ws/{CEP}/json/

OpenWeatherMap: previsão do tempo → https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}

📖 Documentação

Código hospedado em: GitHub - sistema-clinica

Deploy (se publicado): https://sistema-clinica.vercel.app

⚡ Projeto desenvolvido como atividade prática de disciplina acadêmica.


---

# ⚙️ backend/.env.example  

```bash
PORT=3000
MONGO_URI=mongodb://localhost:27017/sistema_clinica
JWT_SECRET=seuSegredoAqui
OPENWEATHER_API_KEY=suaChaveOpenWeather

⚙️ frontend/.env.example
VITE_API_URL=http://localhost:3000/api
VITE_OPENWEATHER_KEY=suaChaveOpenWeather
