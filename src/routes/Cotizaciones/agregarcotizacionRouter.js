const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const { agregarCotizacion, actualizarCotizacion, eliminarCotizacion,consultarCotizacion } = require("../../controllers/Cotizaciones/agregarcotizacionControllers");

app.post('/agregarCotizacion',validarToken, agregarCotizacion);
app.put('/actualizarCotizacion',validarToken, actualizarCotizacion);
app.delete('/eliminarCotizacion',validarToken, eliminarCotizacion);
app.post('/consultarCotizacion',validarToken, consultarCotizacion);

module.exports = app;