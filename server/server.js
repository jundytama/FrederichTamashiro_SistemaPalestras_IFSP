const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// Rota de Cadastro de Usuários
app.post('/cadastro', async (req, res) => {
  const { email, nome, senha } = req.body;
  try {
    const [resultado] = await db.execute(
      'INSERT INTO usuarios (email, nome, senha) VALUES (?, ?, ?)',
      [email, nome, senha]
    );
    res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!' });
  } catch (erro) {
    console.error('Erro ao cadastrar:', erro);
    res.status(500).json({ erro: 'Erro no servidor ao tentar realizar o cadastro.' });
  }
});

// Rota de Login de Usuários
app.post('/api/login', async (req, res) => {
  const { email, senha } = req.body;
  try {
    const [usuario] = await db.execute("SELECT * FROM usuarios WHERE email = ?", [email]);
    if (usuario.length === 0) {
      return res.json({ message: 'Email ou senha inválidos', tipoMensagem: 'danger' });
    }
    const verificaUsuario = usuario[0];
    if (verificaUsuario.senha !== senha) {
      return res.json({ message: "Senha inválida!", tipoMensagem: 'danger' });
    }
    const userData = {
      email: verificaUsuario.email,
      nome: verificaUsuario.nome,
      admin: verificaUsuario.admin,
    };
    res.json({ message: 'Login realizado com sucesso!', userData, tipoMensagem: 'success' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao logar!' });
  }
});

// Rota: Cadastro de Eventos (Admin)
app.post('/api/admin', async (req, res) => {
  const { titulo, descricao, nomePalestrante, localEvento, dataEvento } = req.body;
  try {
    const dadosEvento = [titulo, descricao, nomePalestrante, localEvento, dataEvento];
    await db.execute(
      "INSERT INTO palestra (titulo, descricao, nomePalestrante, localEvento, dataEvento) VALUES (?, ?, ?, ?, ?)", 
      dadosEvento
    );
    res.status(201).json({ message: "Evento cadastrado com sucesso!" });
  } catch (error) {
    console.error('Erro interno:', error);
    res.status(500).json({ message: 'Erro ao cadastrar evento!' });
  }
});

// NOVA ROTA: Listagem de Eventos
app.get("/api/palestras", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM palestra");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Erro interno" });
  }
});

// Rota para se inscrever em uma palestra
app.post('/api/inscricao', async (req, res) => {
  const { email, idPalestra } = req.body;
  try {
    const [existente] = await db.execute(
      "SELECT * FROM inscricoes WHERE email_usuario = ? AND id_palestra = ?", 
      [email, idPalestra]
    );

    if (existente.length > 0) {
      return res.status(400).json({ message: "Você já está inscrito nesta palestra!" });
    }

    await db.execute(
      "INSERT INTO inscricoes (email_usuario, id_palestra) VALUES (?, ?)", 
      [email, idPalestra]
    );
    res.status(201).json({ message: "Inscrição realizada com sucesso!" });
  } catch (error) {
    console.error("Erro no servidor:", error);
    res.status(500).json({ message: "Erro ao se inscrever." });
  }
});

const PORTA = 3000;
app.listen(PORTA, () => {
  console.log(`Servidor backend rodando na porta ${PORTA}`);
});