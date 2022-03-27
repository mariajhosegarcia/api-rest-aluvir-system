const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const {
  obtenerUsuarios,
  agregarUsuario,
  desactivarUsuario,
  cambiarImagenUsuario,
  ingresoApi,
} = require("../../controllers/usuarios/usuariosController");

app.get("/obtenerUsuarios" , obtenerUsuarios);
app.post("/agregarUsuario", validarToken, agregarUsuario);
app.post("/cambiarImagenUsuario", validarToken, cambiarImagenUsuario);
app.post("/desactivarUsuario", validarToken, desactivarUsuario);

app.post("/ingreso", ingresoApi);

module.exports = app;
















