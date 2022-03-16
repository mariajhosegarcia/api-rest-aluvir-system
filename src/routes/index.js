const express = require("express");
const app = express.Router();

const usuariosRoutes = require('./usuarios/usuariosRoutes');
const sistemaRoutes = require('./sistema/sistemasRoutes');
const ventasRoutes = require('./ventas/ventasRoutes');

app.use('/usuarios', usuariosRoutes);
app.use('/sistema', sistemaRoutes);
app.use('/ventas', ventasRoutes);

module.exports = app;