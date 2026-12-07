function nombreCompleto(nombre,apellido){
    return `${nombre} ${apellido}`;
}
console.log(nombreCompleto("Miriam","Cespedes"))
//2.
function esMayorDeEdad(edad){
    return(edad >= 18);
}
console.log(esMayorDeEdad(17));
//3.

function describirPersona(persona){
    return `Empleado: ${nombreCompleto(persona.nombre, persona.apellido)},${persona.cargo},${persona.edad} años`;
}
    const registro = [
        {nombre: "Jael", apellido: "Solis", cargo: "supervisor", edad: 33},
        {nombre: "Eva", apellido: "Sainz", cargo: "contador", edad: 30},
        {nombre: "Josue", apellido: "Rodriguez", cargo: "asistente", edad: 31},
        {nombre: "Janet", apellido: "Restrepo", cargo: "mensajero", edad: 17}
    ];

    for (const reg of registro){
        console.log(nombreCompleto(reg.nombre, reg.apellido));
        console.log(esMayorDeEdad(reg.edad));
        console.log(describirPersona(reg));
    }
    