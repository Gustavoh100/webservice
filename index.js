const express = require('express');
const app = express();




//##########################################################################################################################
app.use(express.json());
//##########################################################################################################################
const produtos = [
    {
        id: 1,
        nome: "nescau",
        marca: "nestle"
    },
    {
        id: 2,
        nome: "bola",
        marca: "nike"
    },
    {
        id: 3,
        nome: "Pc",
        marca: "pichau"
    },


]

//##########################################################################################################################
//Buscar todos os produtos 
app.get('/produtos', (req, res) => {
    res.status(200).json(produtos);
})
//##########################################################################################################################
//buscar produto por id 
app.get('/produtos:id', (req, res) => {
    const produto = produtos.find(p => p.id === Number(req.params.id));
    if (!produto) {
        return res.status(404).json({ erro: 'produto não encontrado' });
    }
    res.status(200).json(produtos);
})

//##########################################################################################################################
app.get('/produtos', (req, res) => {
    const { marca, nome } = req.query;
    if (marca || nome) {
        const produtosFiltros = produtos.filter(item => item.marca.includes(marca) || item.nome.includes(nome))
        res.status(200).json(produtosFiltros);
    } else {
        res.status(200).json(produtos)
    }
});

//##########################################################################################################################
app.get('/produtos', (req, res) => {
    const nome = req?.body?.nome || null
    const marca = req?.body?.marca || null
    if (!marca) {
        res.status(400).json({ error: ' marca é obrigatorio ' })
    }
    if (!nome) {
        res.status(400).json({ error: ' nome  é obrigatorio ' })
    }
    const novoProduto = {
        id: produtos.length + 1, nome: nome, marca: marca
    };
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
})
//##########################################################################################################################
//buscar produto por id 
app.get('/produtos:id', (req, res) => {
    const produto = produtos.find(p => p.id === Number(req.params.id));
    if (!produto) { return res.status(404).json({ erro: "produto não encontrado" });
};

    if(req?.body.marca && req.body.nome != "") {
    produto.marca = req.body.marca;
};


    if(req?.body.nome && req.body.marca != "") {
    produto.nome = req.body.nome;
};

 res.status(200).json(produtos);
})


//##########################################################################################################################
app.get('produtos/:id/xml', (req , res ) => {
const produto = produtos.find (p => p.id === Number( req.params.id));
if(!produto) {
   return res,status(404).type('application/xml').send('<erro>Produto não encontrado</erro>');
}
res.status(200).type('application/xml'.send(`<id>${produto.id}</id><nome>${produto.nome}</nome><marca>${produto.marca}</marca>`))
})




//##########################################################################################################################

const porta = 8080;
app.listen(
    porta, () => console.log('servidor rodando na porta 8080')
);




// 200 ok sucesso 
// 201 recurso criado 
// 204 sucesso sem corpo na resposta 
// 404 não encontrado 


//npm install --save-dev jest supertest 