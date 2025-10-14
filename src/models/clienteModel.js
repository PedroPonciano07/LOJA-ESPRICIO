const { sql, getConnection } = require("../config/db");

const clienteModel = {
    
    buscarTodos: async () => {

        try {

            const pool = await getConnection();

            let sql = 'SELECT * FROM clientes';

            const result = await pool.request().query(sql);

            return result.recordset;


        } catch (error) {
            console.error(`erro ao buscar clientes:`, error);
            throw error;
        }
    },

    
    inserirCliente: async (nomeCliente, cpfCliente) => {
        try {

            const pool = await getConnection();

            let querysql = `INSERT INTO Clientes(nomeCliente, cpfCliente) VALUES(@nomeCliente, @cpfCliente)`;

            
            await pool.request()
                .input('nomeCliente', sql.VarChar(40), nomeCliente)
                .input('cpfCliente', sql.CHAR(14), cpfCliente)
                .query(querysql);

        } catch (error) {
            console.error(`erro ao inserir cliente, error`);
            throw error;
        }
    }
}

module.exports = { clienteModel }