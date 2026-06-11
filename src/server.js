const express = require('express');
const cors = require('cors')

const app = express();

app.use(cors());
app.use(express.json());

const despesasRoutes = require('./routes/despesasRoutes')

app.use(express.json());

app.use('/despesas', despesasRoutes);

const port = 3000
app.listen(port, () => {
    console.log(`API organizada rodando na porta ${port}!`);
});