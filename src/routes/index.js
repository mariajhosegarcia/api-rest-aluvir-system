const express = require("express");
const app = express.Router();

const usuariosRoutes = require('./usuarios/usuariosRoutes');
const sistemaRoutes = require('./sistema/accesosRoutes');

app.use('/usuarios', usuariosRoutes);
app.use('/sistema', sistemaRoutes);

module.exports = app;