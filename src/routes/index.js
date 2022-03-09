const express = require("express");
const app = express.Router();

const usuariosRoutes = require('./usuarios/usuariosRoutes');
const sistemaRoutes = require('./sistema/sistemasRoutes');
const comprasRoutes = require('./compras/comprasRoutes');

app.use('/usuarios', usuariosRoutes);
app.use('/sistema', sistemaRoutes);
app.use('/compras', comprasRoutes);

module.exports = app;