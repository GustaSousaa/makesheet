const express = require("express");
const app = express();

app.use(express.json());

// importa as rotas do usuário
const userRoutes = require("./routes/user.routes");

// usa as rotas
app.use("/users", userRoutes);

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));