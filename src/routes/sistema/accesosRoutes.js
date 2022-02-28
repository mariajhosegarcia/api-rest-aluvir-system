const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const { agregarAcceso } = require("../../controllers/sistema/accesosController");

app.post('/agregarAcceso', validarToken, agregarAcceso);

module.exports = app;