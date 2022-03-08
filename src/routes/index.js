const express = require("express");
const app = express.Router();

<<<<<<< HEAD
const usuariosRoutes = require("./usuarios/usuariosRoutes");
const sistemaRoutes = require("./sistema/sistemasRoutes");
const clientesRoutes = require("./clientes/clientesRoutes");
=======
const usuariosRoutes = require('./usuarios/usuariosRoutes');
const sistemaRoutes = require('./sistema/sistemasRoutes');
>>>>>>> 2d07593fe8afa8cd0f26986a33d7e0e356a8b51f

app.use("/usuarios", usuariosRoutes);
app.use("/sistema", sistemaRoutes);
app.use("/clientes", clientesRoutes);

module.exports = app;
