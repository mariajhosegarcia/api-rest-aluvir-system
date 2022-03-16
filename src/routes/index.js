const express = require("express");
const app = express.Router();

const usuariosRoutes = require('./usuarios/usuariosRoutes');
const sistemaRoutes = require('./sistema/sistemasRoutes');
const proveedoresRoutes = require('./proveedores/proveedoresRoutes');
const bitacorasRoutes = require('./seguridad/bitacorasRoutes');
const cuentasRoutes = require("./cuentas/cuentasRoutes");
const clientesRoutes = require("./clientes/clientesRoutes");
const ventasRoutes = require('./ventas/ventasRoutes');
const empleadosRouter = require('./empleados/empleadosesRoutes');

app.use('/usuarios', usuariosRoutes);
app.use('/sistema', sistemaRoutes);
app.use('/proveedores', proveedoresRoutes);
app.use('/bitacora', bitacorasRoutes);
app.use("/cuentas", cuentasRoutes);
app.use("/clientes", clientesRoutes);
app.use('/ventas', ventasRoutes);
app.use('/empleados', empleadosRouter);

module.exports = app;