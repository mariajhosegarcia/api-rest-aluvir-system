const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const { agregarClientes, eliminarClientes, actualizarClientes } = require("../../controllers/clientes/clientesController");

app.post("/agregarClientes", validarToken, agregarClientes);
app.delete("/eliminarClientes", validarToken, eliminarClientes);
app.put("/actualizarClientes", validarToken, actualizarClientes);

module.exports = app;
