const express = require('express');
const crypto = require('crypto')
const app = express();
const port = 3000;
app.use(express.json());

let despesas = [];

app.get('/despesas',(req, res) =>{
    res.json(despesas);
});

app.post('/despesas', (req, res) =>{
    const novaDespesa = {
        id: crypto.randomUUID(),
        data_despesa: new Date().toISOString(),
        ...req.body
    }
    despesas.push(novaDespesa)
    res.status(201).json({mensagem: "Despesa salva com sucesso!"})
});

app.delete('/despesas/:id', (req, res) =>{
    const idParaDeletar = req.params.id
    despesas = despesas.filter(despesas => despesas.id !== idParaDeletar)

    res.status(204).send()
})



app.listen(port, () => {
    console.log(`Example port app listening on port ${port}`);
});