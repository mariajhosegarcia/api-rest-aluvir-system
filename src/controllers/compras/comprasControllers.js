const dbHelper = require("../../database/dbHelper");
const responseHttp = require("../../tools/response");

const agregarCompra = async (req,res) => {
    const { body } = req;
    const { FACTURA, CODPROVEEDOR, FECHA, SUBTOTAL, DESCUENTO, ISV, TOTAL } = body; 

    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
        const datos = await databasehelper.query("CALL AS_SP_AGREGAR_COMPRA(?,?,?,?,?,?,?)", [FACTURA, CODPROVEEDOR, FECHA, SUBTOTAL, DESCUENTO, ISV, TOTAL]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha registrado la accion en Compras";
         
        return res.status(200).send(resHttp);
        resHttp.existeError = true;
        resHttp.mensaje = error;

        return res.status(400).send(resHttp);
    } catch (error) {
        
    }
}

const actualizarCompra = async (req,res) => {
    const { body } = req;
    const { COD, FACTURA, CODPROVEEDOR, FECHA, SUBTOTAL, DESCUENTO, ISV, TOTAL } = body; 

    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
        const datos = await databasehelper.query("CALL AS_SP_ACTUALIZAR_COMPRA(?,?,?,?,?,?,?,?)", [COD, FACTURA, CODPROVEEDOR, FECHA, SUBTOTAL, DESCUENTO, ISV, TOTAL]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha actualizado la accion en Compras";
         
        return res.status(200).send(resHttp);
        resHttp.existeError = true;
        resHttp.mensaje = error;

        return res.status(400).send(resHttp);
    } catch (error) {
        
    }

}

const eliminarCompra = async (req,res) => {
    const { body } = req;
    const { COD } = body; 

    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
        const datos = await databasehelper.query("CALL AS_SP_ELIMINAR_COMPRA(?)", [COD]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha eliminado la accion en Compras";
         
        return res.status(200).send(resHttp);
        resHttp.existeError = true;
        resHttp.mensaje = error;

        return res.status(400).send(resHttp);
    } catch (error) {
        
    }

}

const consultarCompra = async (req,res) => {
    const { body } = req;
    const { COD, FACTURA } = body; 

    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
        const datos = await databasehelper.query("CALL AS_SP_CONSULTAR_COMPRA(?,?,?,?,?,?,?,?)", [COD, FACTURA]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha consultado la accion en Compras";
         
        return res.status(200).send(resHttp);
        resHttp.existeError = true;
        resHttp.mensaje = error;

        return res.status(400).send(resHttp);
    } catch (error) {
        
    }

}

module.exports = { agregarCompra, actualizarCompra, eliminarCompra, consultarCompra }
