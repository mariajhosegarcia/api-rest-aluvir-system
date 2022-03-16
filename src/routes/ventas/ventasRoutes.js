const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const {
  agregarVentas,
  eliminarVentas,
  actualizarVentas,
} = require("../../controllers/ventas/ventasController");

app.post("/agregarVentas", validarToken, agregarVentas);
app.put("/actualizarVentas", validarToken, actualizarVentas);
app.delete("/eliminarVentas", validarToken, eliminarVentas);

module.exports = app;
