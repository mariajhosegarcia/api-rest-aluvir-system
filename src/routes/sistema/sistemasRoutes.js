const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const { agregarAcceso } = require("../../controllers/sistema/sistemasController");
const { consultarPermiso } = require("../../controllers/sistema/permisosController");

app.post('/agregarAcceso', validarToken, agregarAcceso);
app.post('/consultarPermiso', validarToken, consultarPermiso);

module.exports = app;