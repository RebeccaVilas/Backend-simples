const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// conexão com banco
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "web_03mb"
});

// ROTA 1 → LISTAR PRODUTOS
app.get("/produtos", (req, res) => {
  db.query("SELECT * FROM produtos", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// ROTA 2 → CADASTRAR PRODUTO
app.post("/produtos", (req, res) => {
  const { nome, preco } = req.body;

  db.query(
    "INSERT INTO produtos (nome, preco) VALUES (?, ?)",
    [nome, preco],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Produto cadastrado");
    }
  );
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});