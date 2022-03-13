const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const { agregarBitacora, consultarBitacoraPorFecha } = require("../../controllers/seguridad/bitacorasController");

app.post('/agregarBitacora', validarToken, agregarBitacora);
app.get('/consultarBitacoraPorFecha', validarToken, consultarBitacoraPorFecha);

module.exports = app;