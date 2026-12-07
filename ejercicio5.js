const capacitaciones = [
  { id: 1, titulo: "Primeros auxilios", horas: 8, completada: false },
  { id: 2, titulo: "Atencion al publico", horas: 12, completada: true },
  { id: 3, titulo: "Seguridad de datos", horas: 6, completada: false }
];
 
function agregarCapacitacion(lista,capacitacion){
    lista.push(capacitacion);
    return lista;
}

function buscarCapacitacion(lista,id){
    const curso = lista.find(cur => cur.id === id);
    if (curso === undefined){
        return null;
    }
    return curso;
}

function marcarCompletada(lista,id){
    const curso = lista.find(cur => cur.id === id);
    if (curso === undefined){
        return false;
    }
    curso.completada = true; 
    return true;
}

function eliminarCapacitacion(lista,id){
    const posicion = lista.findIndex(cur => cur.id === id);
    if (posicion === -1){
        return false;
    }
    lista.splice(posicion, 1);
    return true;
}

console.log(agregarCapacitacion(capacitaciones, { id: 4, titulo: "Liderazgo", horas: 10, completada: false }).length);
console.log(buscarCapacitacion(capacitaciones, 2).titulo);
console.log(buscarCapacitacion(capacitaciones, 99));
console.log(marcarCompletada(capacitaciones, 1)); 
console.log(buscarCapacitacion(capacitaciones, 1).completada);
console.log(marcarCompletada(capacitaciones, 99)); 
console.log(eliminarCapacitacion(capacitaciones, 3)); 
console.log(capacitaciones.length);
console.log(eliminarCapacitacion(capacitaciones, 99));
console.log(capacitaciones.length);