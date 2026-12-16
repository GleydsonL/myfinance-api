const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(express.json());

// Conexao com MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB conectado!"))
  .catch((erro) => console.log("Erro:", erro));

// Modelo de despesa
const Despesa = mongoose.model("Despesa", {
  descricao: String,
  valor: Number,
  categoria: String
});

// Rota inicial
app.get("/", (req, res) => {
  res.send("Minha primeira API esta funcionando!");
});

// Cadastrar despesa
app.post("/despesas", async (req, res) => {
  try {
    const despesa = await Despesa.create(req.body);
    res.status(201).json(despesa);
  } catch (erro) {
    res.status(400).json({ erro: "Erro ao cadastrar despesa" });
  }
});

// Listar despesas
app.get("/despesas", async (req, res) => {
  const despesas = await Despesa.find();
  res.json(despesas);
});
// Editar despesa
app.put("/despesas/:id", async (req, res) => {
  try {
    const despesa = await Despesa.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!despesa) {
      return res.status(404).json({ erro: "Despesa não encontrada" });
    }

    res.json(despesa);
  } catch (erro) {
    res.status(400).json({ erro: "Erro ao editar despesa" });
  }
});
// Excluir despesa
app.delete("/despesas/:id", async (req, res) => {
  try {
    const despesa = await Despesa.findByIdAndDelete(req.params.id);

    if (!despesa) {
      return res.status(404).json({ erro: "Despesa não encontrada" });
    }

    res.json({ mensagem: "Despesa excluída com sucesso" });
  } catch (erro) {
    res.status(400).json({ erro: "Erro ao excluir despesa" });
  }
});

// Consultar total gasto
app.get("/despesas/total", async (req, res) => {
  const despesas = await Despesa.find();

  const total = despesas.reduce(
    (soma, despesa) => soma + despesa.valor,
    0
  );

  res.json({ total: total });
});

// Iniciar servidor
app.listen(3000, () => {
  console.log("Servidor iniciado na porta 3000");
});
