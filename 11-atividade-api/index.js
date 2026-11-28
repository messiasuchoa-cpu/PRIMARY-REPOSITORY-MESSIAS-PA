// importações.
const express = require('express')
const cors = require('cors')
const { Sequelize, DataTypes } = require('sequelize')

//Configuração do banco de dados.
const sequelize = new Sequelize('biblioteca', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
})

//Caracteristica da tabela no banco de dados.
const livros = sequelize.define('livros', {
titulo: { type: DataTypes.STRING, allowNull: false },
autor: { type: DataTypes.STRING, allowNull: false },
paginas: { type: DataTypes.DECIMAL, allowNull: false },
preco: { type: DataTypes.DECIMAL, allowNull: false }
})

// Configurações de API.
const api = express()
api.use(cors())
api.use(express.json())

const port = 5000

// Cadastrar um novo cliente.
api.post('/livros', async (req, res) => {
    try {
        //Virão doo Bruno.
        const { titulo, autor, paginas, preco } = req.body

        //Salvandi na tabela do banco de daodos.
        const novoLivro = await livros.create({ titulo, autor, paginas, preco })

        //Resposta da API.
        res.status(201).json({ mensagem: 'Livro cadastrado com sucesso! cliente: novoLivro })'})
    } catch (error) {
        res.status(400).json({ mensagem: 'Erro ao cadastrar cliente.' })
    }
})

// Consultar todos os clientes no banco de dados.
api.get('/livros', async (req, res) => {
    try {
        const todosOsLivros = await livros.findAll()
        res.json(todosOsLivros)
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao buscar livro.' })
    }
})

// Iniciando o servidor e conectando ao banco de dados.
sequelize.sync().then(() => {
    api.listen(port, () => {
        console.log(`Servidor rodando na porta em http://localhost:${port}`)
        console.log(`Banco de dados conectado.`)
    })
}).catch(erro => {
    console.log('Erro ao conectar ao banco de dados.', erro)
    console.log('Encontre o erro aqui: ', erro)
})