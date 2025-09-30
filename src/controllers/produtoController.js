const { default: Message } = require("tedious/lib/message");
const {} = require("../models/produtosModel");

 const produtoController = {
    listarProdutos: async (req, res) =>{
        try {
            const produtos = await produtoModel.buscarTodos();

            res.status(200).json(produtos);

        } catch (error) {
            console.log("erro ao listar produtos:", error);
            res.status(500).json({Message:`erro ao buscar produtos`})
            
        }
    }
  
 }

 module.exports = {produtoController}