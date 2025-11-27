const express = require('express');
const connectDB = require('./db'); // Importa a chave
const app = express();
const PORT = 3000;

let connection = null;

app.use(express.json());
app.use(express.static('public'));

// LISTAR
app.get('/usuarios', async (req, res) => {
    try {
      const [rows] = await connection.query('SELECT * FROM usuarios');
      res.json(rows);
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao buscar usuários');
    }
  });

// CRIAR
app.post('/usuarios', async (req, res) => {
    const { nome, email } = req.body;
    try {
      await connection.query(
        'INSERT INTO usuarios (nome, email) VALUES (?, ?)',
        [nome, email]
      );
      res.status(201).send('Usuário criado com sucesso!');
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao criar usuário');
    }
  });

// 🔥 ATUALIZAR
app.put('/usuarios/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, email } = req.body;

  try {
    await connection.query(
      'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
      [nome, email, id]
    );

    res.send('Usuário atualizado com sucesso!');
  } catch (error) {
    console.error(error);
    res.status(500).send('Erro ao atualizar usuário');
  }
});

// DELETAR
app.delete('/usuarios/:id', async (req, res) => {
    const { id } = req.params;
    try {
      await connection.query('DELETE FROM usuarios WHERE id = ?', [id]);
      res.send('Usuário apagado!');
    } catch (error) {
      console.error(error);
      res.status(500).send('Erro ao apagar');
    }
  });

const startServer = async () => {
  try {
    connection = await connectDB();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error('Falha ao iniciar:', error);
  }
};

startServer();
