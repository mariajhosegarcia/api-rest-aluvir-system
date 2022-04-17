const express = require("express");
const app = express.Router();

const { validarToken } = require("../../middlewares/token");
const {
  obtenerUsuarios,
  agregarUsuario,
  desactivarUsuario,
  cambiarImagenUsuario,
  ingresoApi,
  consultarUltimoUsuario,
} = require("../../controllers/usuarios/usuariosController");

app.get("/obtenerUsuarios" , validarToken ,obtenerUsuarios);
app.get("/consultarUltimoUsuario" , validarToken ,consultarUltimoUsuario);
app.post("/agregarUsuario", validarToken, agregarUsuario);
app.post("/cambiarImagenUsuario", validarToken, cambiarImagenUsuario);
app.post("/desactivarUsuario", validarToken, desactivarUsuario);

app.post("/ingreso", ingresoApi);

module.exports = app;
















