const express = require("express");
const app = express.Router();

const usuariosRoutes = require('./usuarios/usuariosRoutes');
const sistemaRoutes = require('./sistema/sistemasRoutes');
const bitacorasRoutes = require('./seguridad/bitacorasRoutes');
const cuentasRoutes = require("./cuentas/cuentasRoutes");

app.use('/usuarios', usuariosRoutes);
app.use('/sistema', sistemaRoutes);
app.use('/bitacora', bitacorasRoutes);
app.use("/cuentas", cuentasRoutes);

module.exports = app;