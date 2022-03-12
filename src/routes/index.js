const express = require("express");
const app = express.Router();

const usuariosRoutes = require("./usuarios/usuariosRoutes");
const sistemaRoutes = require("./sistema/sistemasRoutes");
const clientesRoutes = require("./clientes/clientesRoutes");

app.use("/usuarios", usuariosRoutes);
app.use("/sistema", sistemaRoutes);
app.use("/clientes", clientesRoutes);

module.exports = app;
