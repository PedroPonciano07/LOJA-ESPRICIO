
const { sql, getConnection } = require("../config/db");

const produtoModel = {
    buscarTodos: async() => {

        try{

            const pool = await getConnection();

            let sql =` SELECT * FROM Produtos`;

            const result = await pool.request().query(sql);

            return result.recordset;


        } catch(error) {
            console.error(`Erro ao buscar produtos:`, error);
            throw error;
        }
    },
    inserirProdutos: async (nomeProduto, precoProduto) => {
        try {
            const pool = await getConnection();
            let querysql = `INSERT INTO PRODUTO(nomeProduto, precoProduto) VALUES(@nomeProduto,@procoProduto)`;
            await pool.request()
            .input(`nomeProduto`, sql.VarChar(100), nomeProduto)
            .input(`precoProduto`, sql.Decimal(100), precoProduto)
            .query(querysql)

            
        } catch (error) {
            console.error(`erro ao inserir produto`, error);
            throw error;
        }
        
    }
}

module.exports = {produtoModel}

