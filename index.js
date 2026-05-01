const express = require('express')
const app = express()
const port = 3000

app.use(express.urlencoded({ extended: true}))

app.get('/', (req, res) => {
  res.send(`
    <h1>loja online</h1>
    <p>exemplo prático de HTTPS</p>
    <a href="/cadastro">ir para cadastro/compra</a>
  `);
});

app.get('/cadastro', (req, res) => {
  res.send(`
    <h1>finalizar compra</h1>
    <form action="/finalizar" method="POST"
    <label>nome:</label><br>
    <input type="text" name="nome"><br><br>

    <label>email:</label><br>
    <input type="email" name="email"><br><br>
    <label>número do cartão (fictívio):</label><br>
    <input type="text" name="cartao"><br><br>

    <label>endereço:</label><br>
    <input type="text" name="endereco"><br><br>

    <button type="submit">enviar compra</button>
    </form>
    `);
  });

  app.post('/finalizar', (req, res) => {
    const { nome, email, cartao, endereco } = req.body;

    res.send(`
      <h1>compra recebida</h1>
      <p><strong>nome:</strong> ${nome}</p>
      <p><strong>email:</strong> ${email}</p>
      <p><strong>cartão:</strong> ${cartao}</p>
      <p><strong>endereço:</strong> ${endereco}</p>

      <hr>
      <p>esses dados foram enviados do navegador para o servidor</p>
      <p>é por isso que o suso de HTPPS é essencial: ele protege a comunicação durante a transmissão.</p>
      `)
  })

  app.listen<port,() => {
    console.log(`servidor rodando na porta $port{}`);
  }