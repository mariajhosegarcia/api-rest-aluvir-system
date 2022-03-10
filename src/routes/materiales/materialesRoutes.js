const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const { agregarMaterial, actualizarMaterial, eliminarMaterial, consultarMaterial } = require("../../controllers/materiales/materialesControllers");

app.post('/agregarMaterial', validarToken, agregarMaterial);
app.put('/actualizarMaterial', validarToken, actualizarMaterial);
app.delete('/eliminarMaterial', validarToken, eliminarMaterial);
app.get('/consultarMaterial', validarToken, consultarMaterial);

module.exports = app;