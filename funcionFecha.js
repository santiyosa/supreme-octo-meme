/* const sumarFlecha = (a, b) => { return a + b; }; */

/* let nombre = prompt("Escribe tu nombre");
let documento = prompt("Escribe tu documento");


const saludarFlecha = (nombre, documento) => 
  {alert(`Su nombre es ${nombre} y su documento es ${documento} `) }


saludarFlecha(nombre, documento) */

// Un usuario que ingrese x cantidad de notas y retorne el promedio. En el main
// validar si aprueba o no

let cantidad = parseInt(prompt("Ingresa la cantidad de notas: "));
let suma;
let nota
let promedio;

const promedioFlecha = cantidad => {
  for (let index = 1; index <= cantidad; index++) {
    nota = parseInt(prompt(`Ingresa la nota ${index}: `));
    suma = suma + nota;
    console.log("La suma " +suma);
    console.log("La suma " +nota);
  }
  promedio = suma/cantidad;
  return promedio;
}




/* 
if (estado>=3) {
  alert("Estudiante aprobado")
} else {
  alert("Estudiante Reprobado")
} */

