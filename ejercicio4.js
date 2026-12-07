/*agregarPersona(lista, persona): agrega la persona y devuelve la lista.
buscarPorId(lista, id): devuelve la persona, o null si no existe.
editarCargo(lista, id, nuevoCargo): cambia el cargo de esa persona y devuelve true; si no existe, devuelve false.
eliminarPersona(lista, id): la quita de la lista y devuelve true o false según si existía.*/ 

const personal = [
    {id: 10, nombre: "Simon", apellido: "Quispe", cargo: "subdirector", area: "legal", edad: 44},
    {id: 20, nombre: "Juan", apellido: "Delgado", cargo: "secretario", area: "contabilidad", edad: 51},
    {id: 30, nombre: "Isabel", apellido: "Choque", cargo: "director", area: "legal", edad: 35},
];

function agregarPersona(lista,persona){
    lista.push(persona);
    return lista;

}
function buscarPorId(lista,id){
    const persona = lista.find(per => per.id === id);
    if (persona === undefined){
        return null;
    }
    return persona;

}
function editarCargo(lista,id,nuevoCargo){
     const persona = lista.find(per => per.id === id);
     if (persona === undefined){
        return false;
     }
    persona.cargo = nuevoCargo; 
    return true;
}

function eliminarPersona(lista,id){
    const posicion = lista.findIndex(per => per.id === id);
    if (posicion === -1){
        return false;
    }
    lista.splice(posicion, 1);
    return true;
}
 const nuevoEmpleado = {
    id: 40, 
  nombre: "Carlos", 
  apellido: "Mamani", 
  cargo: "analista", 
  area: "sistemas", 
  edad: 29
 };
    agregarPersona(personal, nuevoEmpleado);
    console.log(personal);
    console.log(personal.length);

    console.log(buscarPorId(personal, 20));
    console.log(buscarPorId(personal, 99));
    console.log(editarCargo(personal, 10, "tesorero"));
    console.log(personal);
    console.log(buscarPorId(personal, 10).cargo);
    console.log(editarCargo(personal, 99, "otro"));

     console.log(editarCargo(personal, 10, "tesorero"));
     console.log(personal.length); 
