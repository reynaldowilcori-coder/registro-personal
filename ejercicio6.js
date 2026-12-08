//Ejercicio 6
 
const personal = [
  { id: 1, nombre: "Ana", email: "ana@correo.com" },
  { id: 2, nombre: "Luis", email: "luis@correo.com" }
];

function nombreValido(texto){
    return texto.trim().length > 0;
}

function emailValido(email){
    return email.includes("@") && email.includes(".");
}

function idDisponible(lista,id){
    return !lista.some(p => p.id === id);
}

console.log(nombreValido("Ana"));
console.log(nombreValido("   ")); 
console.log(nombreValido("")); 
console.log(emailValido("ana@correo.com"));
console.log(emailValido("ana@correo"));
console.log(idDisponible(personal, 3));
console.log(idDisponible(personal, 1));