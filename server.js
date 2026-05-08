const express = require('express');

const app = express();

app.use(express.json());

let usuarios = [];

// Rota inicial
app.get('/', (req, res) => {
    res.send('API funcionando!');
});

// Listar usuários
app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

// Cadastrar usuário
app.post('/usuarios', (req, res) => {
    const usuario = req.body;

    usuarios.push(usuario);

    res.json({
        mensagem: 'Usuário cadastrado com sucesso!',
        usuario
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
