## API Reference 

## Produtos 

## GET /produtos 

-**descricao de rota**: Obtem uma lista de produto 
-**response**: array de produtos 

##POST /produtos 
-**descricao de rota**:cria um novo produto
-**body**:
```
{
    "nomeProduto" : "produtoExemplo",
    "precoProduto": 0.00
}
```
-**Response**:
´´´
{
    "message": "produto cadastrado com sucesso"
}
´´´