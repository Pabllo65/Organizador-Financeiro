const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

app.use(express.json());


app.get('/despesas', async(req, res) =>{
    try {
        const despesas = await prisma.despesa.findMany();
        res.json(despesas);
    } catch (error) {
        console.log("Erro ao buscar despesas:", error);
        res.status(500).json({erro:"Não foi possivel carregar as despesas"})
    }

});

app.post('/despesas', async(req, res) =>{
    try {
        const { descricao, valor } = req.body;
        if (!descricao || !valor) {
            return res.status(400).json({erro: "Descrição e valor são obrigatorios."})
        }

        const novaDespesa = await prisma.despesa.create({
            data: req.body
        });

        res.status(201).json(novaDespesa);
    } catch(error){
        console.error("Erro ao salvar despesa:", error);
        res.status(500).json({ erro:"Erro interno ao salvar a despesa."})
    }
});

app.delete('/despesas/:id', async(req, res) =>{
    try {
        await prisma.despesa.delete({
            where: {id:req.params.id}
        });

        res.status(204).send();
    } catch (error) {
        console.error("Erro ao eliminar despesa:", error);
        res.status(404).json({erro: "Despesa não encontrada para eliminação."})
    }
});


const port = 3000;
app.listen(port, () => {
    console.log(`API protegida e a rodar na porta ${port}`);
});