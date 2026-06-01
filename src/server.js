const express = require('express');
const app = express()

const despesasRoutes = require('./routes/despesasRoutes')

app.use(express.json());

app.use('/despesas', despesasRoutes);

const port = 3000
app.listen(port, () => {
    console.log(`API organizada rodando na porta ${port}!`);
});