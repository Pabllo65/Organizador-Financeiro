const { PrismaClient } = require('@prisma/client');
const { z } = require('zod');

const prisma = new PrismaClient();

const DesesasController = {

    listar:async (req, res) => {

        try{
            const despesas = await prisma.despesa.findMany();
            res.json(despesas);
        } catch (error) {
            console.error("Erro ao buscar despesas", error);
            res.status(500).json({erro: "Não foi possivel carregar as despesas."});
        }
    },

    criar: async (req, res) => {
        try {
            const despesaSchema = z.object({
                descricao: z.string().min(3, "A descrição precisa ter pelo menos 3 letras"),
                valor: z.number().positive("O valor deve ser maior que zero"),
                forma_pagamento: z.string().min(1, "A forma de pagamento é obrigatoria")
            });

            const dadosValidados = despesaSchema.parse(req.body);

            const novaDespesa = await prisma.despesa.create({
                data: dadosValidados
            });

            res.status(201).json(novaDespesa);
        } catch (error) {
            if (error instanceof z.ZodError) {
                return res.status(400).json({erro: "Erro de validação", detalhes:error.erro})
            }
            console.error("Erro ao salvar despesa:", error);
            res.status(500).json({erro: "Erro interno ao salvar a despesa"});
        }
    },

    deletar: async (req, res) => {
        try {
            await prisma.despesa.delete({
                where : { id:req.params.id }
            });
            res.status(204).send();
        }catch (error) {
            console.error("Erro ao eliminar despesa: ", error);
            res.status(404).json({erroo: "Despesa não encontrada"})
        }
    }
};

module.exports = DesesasController;