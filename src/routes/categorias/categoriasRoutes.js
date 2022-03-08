const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const { agregarCategoria, actualizarCategoria, eliminarCategoria } = require("../../controllers/categorias/categoriasControllers");

app.post('/agregarCategoria', validarToken, agregarCategoria);
app.put('/actualizarCategoria', validarToken, actualizarCategoria);
app.delete('/eliminarCategoria', validarToken, eliminarCategoria);

module.exports = app;