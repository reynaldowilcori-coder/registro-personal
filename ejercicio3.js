/*Lo que va dentro de find, filter y map es una //función flecha: l => ... significa "para cada libro l, haz esto".

Ejercicios

Crea un array personal con 5 personas ficticias. Cada una con id, nombre, apellido, cargo, area y edad. Usa al menos dos áreas distintas.
Con push, agrega una sexta persona e imprime cuántas hay con length.
Con find, busca una persona por id e imprímela. Luego busca un id que no exista y observa qué devuelve.
Con filter, obtén todas las personas de un área y las mayores de 30 años.
Con map, obtén una lista de nombres completos reutilizando tu función nombreCompleto.*/

const personal = [
    {id: 12, nombre: "Pedro", apellido: "Castro", cargo: "director", area: "educacion", edad: 45},
    {id: 22, nombre: "Santiago", apellido: "Enrriquez", cargo: "cajero", area: "contabilidad", edad: 50},
    {id: 32, nombre: "Salustiano", apellido: "Coronel", cargo: "subdirector", area: "legal", edad: 55},
    {id: 42, nombre: "Alberto", apellido: "Huanca", cargo: "secretario", area: "publicidad", edad: 32},
    {id: 52, nombre: "Reynaldo", apellido: "Quispe", cargo: "director", area: "publicidad", edad: 40}

];

    personal.push({id: 62, nombre: "Martha", apellido: "Choque", cargo: "secretaria", area: "legal", edad: 46});
    console.log(personal.length);

    const busca = personal.find(per => per.id === 32);   
    console.log (busca);

    const busca2 = personal.find(per => per.id === 72);
    console.log (busca2);

    const buscaArea = personal.filter(per => per.area === "publicidad");
    const buscaEdad = buscaArea.filter(per => per.edad > 30);
    console.log(buscaEdad);

function nombreCompleto(nombre,apellido){
    return `${nombre} ${apellido}`;
}

const listaNombre = personal.map(per => nombreCompleto(per.nombre, per.apellido));
console.log(listaNombre);
