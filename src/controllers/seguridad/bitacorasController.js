const dbHelper = require("../../database/dbHelper");
const responseHttp = require("../../tools/response");

const agregarBitacora = async (req,res) => {

    const { body } = req;
    const { usuario, accion, detalle } = body;

    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
        
        const datos = await databasehelper.query("CALL AS_SP_AGREGAR_REGISTRO_BITACORA(?,?,?)", [usuario, accion, detalle]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha registro la accion en la bitacora";

        return res.status(200).send(resHttp);

    } catch (error) {

        resHttp.existeError = true;
        resHttp.mensaje = error;

        return res.status(400).send(resHttp);
    }

}


module.exports = { agregarBitacora }