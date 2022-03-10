const dbHelper = require("../../database/dbHelper");
const responseHttp = require("../../tools/response");
const { obtenerDatosToken, generarToken } = require("../../tools/jwt");

var agregarCotizacion = async (req,res) =>{
    
    const { body } = req;
    const { codigo, identidad,fecha,hora,subtotal,descuento,isv,total } = body;
    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
        const datos = await databasehelper.query("CALL AS_SP_AGREGAR_COTIZACION(?,?,?,?,?,?,?,?)", [codigo, identidad,fecha,hora,subtotal,descuento,isv,total]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha Agregado Su Cotizacion correctamente";

        return res.status(200).send(resHttp);

    } catch (error) {
        resHttp.existeError = true;
        resHttp.mensaje = Error;

        return res.status(400).send(resHttp);
    }
}

var actualizarCotizacion = async (req,res) =>{
    
    const { body } = req;
    const { codigo, identidad,fecha,hora,subtotal,descuento,isv,total } = body;
    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
        const datos = await databasehelper.query("CALL AS_SP_ACTUALIZAR_COTIZACION(?,?,?,?,?,?,?,?)", [codigo, identidad,fecha,hora,subtotal,descuento,isv,total]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha Actualizado su Cotizacion correctamente";

        return res.status(200).send(resHttp);

    } catch (error) {
        resHttp.existeError = true;
        resHttp.mensaje = Error;

        return res.status(400).send(resHttp);
    }
}

var eliminarCotizacion = async (req,res) =>{
    
    const { body } = req;
    const { codigo } = body;
    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
        const datos = await databasehelper.query("CALL AS_SP_ELIMINAR_COTIZACION(?)", [codigo]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha Eliminado su Cotizacion Correctamente";

        return res.status(200).send(resHttp);

    } catch (error) {
        resHttp.existeError = true;
        resHttp.mensaje = Error;

        return res.status(400).send(resHttp);
    }
}

var consultarCotizacion = async (req,res) =>{
    
    const { body } = req;
    const { codigo } = body;
    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
        const datos = await databasehelper.query("AS_SP_CONSULTAR_COTIZACION(?)", [codigo]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha Encontrado su cotizacion con Exito";

        return res.status(200).send(resHttp);

    } catch (error) {
        resHttp.existeError = true;
        resHttp.mensaje = Error;

        return res.status(400).send(resHttp);
    }
}

module.exports = { agregarCotizacion,actualizarCotizacion,eliminarCotizacion,consultarCotizacion}