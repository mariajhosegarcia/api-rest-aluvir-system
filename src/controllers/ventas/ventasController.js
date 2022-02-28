const dbHelper = require("../../database/dbHelper");
const responseHttp = require("../../tools/response");
const agregarVentas = async(req,res) => {

    const {body}=req; 
    const {NO_FACTURA, COD_ORDEN_TRABAJO, ID_USUARIO_VENTA, FEC_VENTA,HORA_VENTA, TIPO_PAGO, COD_METODO_PAGO,SUBTOTAL, DESCUENTO, ISV, TOTAL_PAGAR} =body;
    const databasehelper=new dbHelper();
    const resHttp=responseHttp();

    try 
    {
        const datos= await databasehelper.query("CALL AS_SP_AGREGAR_VENTA(?,?,?,?,?,?,?,?,?,?,?)"[NO_FACTURA, COD_ORDEN_TRABAJO, ID_USUARIO_VENTA, FEC_VENTA,HORA_VENTA, TIPO_PAGO, COD_METODO_PAGO,SUBTOTAL, DESCUENTO, ISV, TOTAL_PAGAR])
     resHttp.respuesta=datos;
     resHttp.mensaje="se ha agregado la venta"
     return res.status(200).send(resHttp);
    } catch(error) {
      resHttp.existeError=true;
      resHttp.mensaje=error;
      return res.status(400). send(resHttp);
    }
  }
  var actualizarVentas = async (req,res) =>{
    
    const { body } = req;
    const {NO_FACTURA, COD_ORDEN_TRABAJO, ID_USUARIO_VENTA, FEC_VENTA,HORA_VENTA, TIPO_PAGO, COD_METODO_PAGO,SUBTOTAL, DESCUENTO, ISV, TOTAL_PAGAR} =body;
    const databasehelper=new dbHelper();
    const resHttp=responseHttp();

    try {
        const datos = await databasehelper.query("CALL AS_SP_ACTUALIZAR_VENTA(?,?,?,?,?,?,?,?,?,?,?)", [NO_FACTURA, COD_ORDEN_TRABAJO, ID_USUARIO_VENTA, FEC_VENTA,HORA_VENTA, TIPO_PAGO, COD_METODO_PAGO,SUBTOTAL, DESCUENTO, ISV, TOTAL_PAGAR]);
        resHttp.respuesta = datos;
        resHttp.mensaje = "Su venta se actualizo correctamente";

        return res.status(200).send(resHttp);

    } catch (error) {
        resHttp.existeError = true;
        resHttp.mensaje = Error;

        return res.status(400).send(resHttp);
    }
}

var eliminarVentas = async (req,res) =>{
    
  const { body } = req;
  const { codigo } = body;
  const databasehelper = new dbHelper();
  const resHttp = new responseHttp();

  try {
      const datos = await databasehelper.query("CALL AS_SP_ELIMINAR_VENTAS(?)", [NO_FACTURA]);
      resHttp.respuesta = datos;
      resHttp.mensaje = "la venta se ha eliminado correctamente";

      return res.status(200).send(resHttp);

  } catch (error) {
      resHttp.existeError = true;
      resHttp.mensaje = Error;

      return res.status(400).send(resHttp);
  }

}

Module.exports={agregarVentas, eliminarVentas, actualizarVentas}

