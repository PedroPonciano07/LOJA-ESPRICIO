const { default: Message } = require("tedious/lib/message");
const { produtoModel } = require("../models/produtosModel");

const produtoController = {
    listarProdutos: async (req, res) => {
        try {
            const produtos = await produtoModel.buscarTodos();

            res.status(200).json(produtos);

        } catch (error) {
            console.log("erro ao listar produtos:", error);
            res.status(500).json({ Message: `erro ao buscar produtos` })

        }
    },
    //criar um novo produto 
    //POST /produtos




    criarProduto: async (req, res) => {
        try {

            const { nomeProduto, precoProduto } = req.body;

            if (nomeProduto == undefined || precoProduto == undefined || isNaN(precoProduto)) {
                return res.status(400).json({ error: `campos obrigatorios nao preenchidos` });
            }

            await produtoModel.inserirProduto(nomeProduto, precoProduto);

            res.status(201).json({ message: `Produto cadastrado com sucesso!` });

        } catch (error) {
            console.error(`Error ao casdastrar produto:`, error);
            res.status(500).json({ erro: `Erro no servidor ao cadastar produto!` });
        }
    }
}

module.exports = { produtoController };