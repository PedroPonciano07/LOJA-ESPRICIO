const { clienteModel } = require("../models/clienteModel");

const clienteController = {
    
    listarClientes: async (req, res) => {
        try {
            const clientes = await clienteModel.buscarTodos();

            res.status(200).json(clientes);
        } catch (error) {
            console.log(`erro ao listar clientes:, error`);
            res.status(500).json({ message: `erro ao buscar clientes` });
        }
    },
    
    criarCliente: async (req, res) => {
        try {

            const { nomeCliente, cpfCliente } = req.body;
            if (nomeCliente == undefined || cpfCliente == undefined) {
                return res.status(400).json({ erro: `campos obrigatorios não foram preenchidos` });
            }

           
            await clienteModel.inserirCliente(nomeCliente, cpfCliente);

            res.status(201).json({ message: 'usuário cadastrado com sucesso!' });

        } catch (error) {

            console.error('error ao cadastrar usuário:', error);

            res.status(500).json({ erro: 'erro no servidor ao cadastar usuário!' });
        }
    }
}

module.exports = { clienteController };