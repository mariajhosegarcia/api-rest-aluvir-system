const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const { agregarAcceso, consultarAcceso } = require("../../controllers/sistema/sistemasController");
const { consultarPermiso, otorgarPermiso } = require("../../controllers/sistema/permisosController");

app.post('/agregarAcceso', validarToken, agregarAcceso);
app.post('/consultarPermiso', validarToken, consultarPermiso);
app.get('/consultarAcceso', validarToken, consultarAcceso);
app.post("/otorgarPermiso", validarToken, otorgarPermiso);

module.exports = app;