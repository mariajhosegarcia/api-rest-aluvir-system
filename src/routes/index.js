const express = require("express");
const app = express.Router();

const usuariosRoutes = require('./usuarios/usuariosRoutes');
const sistemaRoutes = require('./sistema/sistemasRoutes');
const categoriasRoutes = require('./categorias/categoriasRoutes');
const materialesRoutes = require('./materiales/materialesRoutes');

app.use('/usuarios', usuariosRoutes);
app.use('/sistema', sistemaRoutes);
app.use('/categorias', categoriasRoutes);
app.use('/materiales', materialesRoutes);

module.exports = app;