import { ModeloEmpleados } from "../models/empleados.model.js";
import { ModeloDesempleados } from "../models/empleados.model.js";

ModeloEmpleados.create({
    name:"alancita",
    edad:23,
    sueldo:100000
},
{
    name:"brenchita",
    edad:25,
    sueldo:1500
}),

ModeloDesempleados.create({
    name:"alancita",
    edad:23,
    sueldo:0
})

export const test = ()=>{
    console.log("funcion para llamar al controlador desde app.js")
}