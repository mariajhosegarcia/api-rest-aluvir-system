const express = require("express");
const app = express.Router();

const usuariosRoutes = require('./usuarios/usuariosRoutes');
const sistemaRoutes = require('./sistema/sistemasRoutes');
const proveedoresRoutes = require('./proveedores/proveedoresRoutes');

app.use('/usuarios', usuariosRoutes);
app.use('/sistema', sistemaRoutes);
app.use('/proveedores', proveedoresRoutes);

module.exports = app;