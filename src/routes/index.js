const express = require("express");
const app = express.Router();

const usuariosRoutes = require('./usuarios/usuariosRoutes');
const sistemaRoutes = require('./sistema/sistemasRoutes');
const agregarcotizacionRouter = require('./Cotizaciones/agregarcotizacionRouter');

app.use('/usuarios', usuariosRoutes);
app.use('/sistema', sistemaRoutes);
app.use('/cotizaciones',agregarcotizacionRouter);

module.exports = app;