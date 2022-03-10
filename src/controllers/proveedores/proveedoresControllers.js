const dbHelper = require("../../database/dbHelper");
const responseHttp = require("../../tools/response");

const agregarProveedor = async (req,res) => {
    const { body } = req;
    const { rtn, nombre, direccion, correo, telefono, fax, celular, sitioweb, asesor, asesorcorreo, asesorcel } = body; 

    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
        const datos = await databasehelper.query("CALL AS_SP_AGREGAR_PROVEEDOR(?,?,?,?,?,?,?,?,?,?,?)", [rtn, nombre, direccion, correo, telefono, fax, celular, sitioweb, asesor, asesorcorreo, asesorcel]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha registrado la accion en Proveedores";
         
        return res.status(200).send(resHttp);

    } catch (error) {

        resHttp.existeError = true;
        resHttp.mensaje = error;

        return res.status(400).send(resHttp);
        
    }
}

const actualizarProveedor = async (req,res) => {
    const { body } = req;
    const { cod, rtn, nombre, direccion, correo, telefono, fax, celular, sitioweb, asesor, asesorcorreo, asesorcel } = body; 

    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {

        const datos = await databasehelper.query("CALL AS_SP_ACTUALIZAR_PROVEEDOR(?,?,?,?,?,?,?,?,?,?,?,?)", [cod, rtn, nombre, direccion, correo, telefono, fax, celular, sitioweb, asesor, asesorcorreo, asesorcel]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha actualizado la accion en Proveedores";
         
        return res.status(200).send(resHttp);

    } catch (error) {
        
        resHttp.existeError = true;
        resHttp.mensaje = error;

        return res.status(400).send(resHttp);
    }
}

const eliminarProveedor = async (req,res) => {
    const { body } = req;
    const { cod } = body; 

    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
      
        const datos = await databasehelper.query("CALL AS_SP_ELIMINAR_PROVEEDOR(?)", [cod]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha eliminado la accion en Proveedores";
         
        return res.status(200).send(resHttp);

    } catch (error) {
       
        resHttp.existeError = true;
        resHttp.mensaje = error;

        return res.status(400).send(resHttp);
    }
}

const consultarProveedor = async (req,res) => {
    const { body } = req;
    const { cod, nombre } = body; 

    const databasehelper = new dbHelper();
    const resHttp = new responseHttp();

    try {
      
        const datos = await databasehelper.query("CALL AS_SP_CONSULTAR_PROVEEDOR(?,?)", [cod, nombre]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Se ha realizado la consulta en Proveedores";
         
        return res.status(200).send(resHttp);

    } catch (error) {
       
        resHttp.existeError = true;
        resHttp.mensaje = error;

        return res.status(400).send(resHttp);
    }
}


module.exports = { agregarProveedor, actualizarProveedor, eliminarProveedor, consultarProveedor }

