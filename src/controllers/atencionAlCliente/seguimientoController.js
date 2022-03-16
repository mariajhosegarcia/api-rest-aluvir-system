const dbHelper = require("../../database/dbHelper");
const responseHttp = require("../../tools/response");

const registrarSeguimiento = async (req, res) => {
  const { body } = req;
  const { VENTA, CLIENTE, DETALLE, CALIFICACION } = body;

  const databasehelper = new dbHelper();
  const resHttp = new responseHttp();

  try {
    const respuesta = await databasehelper.query("CALL AS_SP_REGISTRAR_SEGUIMIENTO(?,?,?,?)", [
      VENTA,
      CLIENTE,
      DETALLE,
      CALIFICACION
    ]);

    resHttp.respuesta = respuesta;
    return res.status(200).send(resHttp);

  } catch (error) {
    resHttp.existeError = true;
    resHttp.mensaje = error.message;

    return res.status(400).send(resHttp);
  }
};

const consultarRegistrosSeguimientos = async (req, res) => {

  const databasehelper = new dbHelper();
  const resHttp = new responseHttp();

  try {
    const datos = await databasehelper.query("CALL AS_SP_CONSULTAR_SEGUIMIENTOS()");

    resHttp.respuesta = datos;
    return res.status(200).send(resHttp);

  } catch (error) {
    resHttp.existeError = true;
    resHttp.mensaje = error.message;

    return res.status(400).send(resHttp);
  }
};


const consultarRegistroSeguimiento = async (req, res) => {

  const { codigo } = req.query;
  const databasehelper = new dbHelper();
  const resHttp = new responseHttp();

  try {
    const datos = await databasehelper.query("CALL AS_SP_CONSULTAR_SEGUIMIENTO(?)", [codigo]);

    resHttp.respuesta = datos;
    return res.status(200).send(resHttp);

  } catch (error) {
    resHttp.existeError = true;
    resHttp.mensaje = error.message;

    return res.status(400).send(resHttp);
  }
};

module.exports = { registrarSeguimiento, consultarRegistrosSeguimientos, consultarRegistroSeguimiento };
