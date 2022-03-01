const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const { agregarBitacora } = require("../../controllers/seguridad/bitacorasController");

app.post('/agregarBitacora', validarToken, agregarBitacora);

module.exports = app;