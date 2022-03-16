const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const {
  agregarEmpleado,
  actualizarEmpleado,
  eliminarEmpleado,
  consultarEmpleado,
} = require("../../controllers/empleados/empleadosControllers");

app.post("/agregarEmpleado", validarToken, agregarEmpleado);
app.put("/actualizarEmpleado", validarToken, actualizarEmpleado);
app.delete("/eliminarEmpleado", validarToken, eliminarEmpleado);
app.get("/consultarEmpleado", validarToken, consultarEmpleado);

module.exports = app;
