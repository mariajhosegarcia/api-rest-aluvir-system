const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const { agregarProveedor, actualizarProveedor, eliminarProveedor, consultarProveedor } = require("../../controllers/proveedores/proveedoresControllers");

app.post('/agregarProveedor', validarToken, agregarProveedor);
app.put('/actualizarProveedor', validarToken, actualizarProveedor);
app.delete('/eliminarProveedor', validarToken, eliminarProveedor);
app.get('/consultarProveedor', validarToken, consultarProveedor)

module.exports = app;