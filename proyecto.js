// Variables utiles
var precio_base = 2000   
var edad_18 = 0.1  // 10%
var edad_25 = 0.2  // 20%
var edad_50 = 0.3  // 30%

var casado_18 = 0.1 // 10%
var casado_25 = 0.2 // 20%
var casado_50 = 0.3 // 30% 

var hijos_recargo = 0.2 // 20%

var recargo = 0
var recargo_total = 0
var precio_final = 0
//  Mensaje de alerta para ingreso de datos 
var nombre = prompt("Ingrese su nombre, por favor")
var edad = prompt("¿Cuantos años tiene? Ingrese solamente números")
var edad_numero = parseInt(edad)
// Validacion mayor de edad
if (edad_numero < 18) {
  alert("Lo sentimos, debe ser mayor de edad para contratar el seguro.")
} else {
  var casado = prompt("¿Está casado actualmente? (si/no)")
  var edad_conyuge_numero = 0
  if ("SI" == casado.toUpperCase()) {
    var edad_conyuge = prompt("¿Que edad tiene su esposo/a?")
    edad_conyuge_numero = parseInt(edad_conyuge)
  }

  var hijos = prompt("¿Tiene hijos o hijas? (si/no)")
  var cantidad_hijos_numero = 0
  if ("SI" == hijos.toUpperCase()) {
    var cantidad_hijos = prompt("¿Cuántos hijos tiene?")
    cantidad_hijos_numero = parseInt(cantidad_hijos)
  }

  // Recargo por edad del asegurado
  if (edad_numero >= 18 && edad_numero < 25) {
    recargo_total += precio_base * edad_18
  } else if (edad_numero >= 25 && edad_numero < 50) {
    recargo_total += precio_base * edad_25
  } else if (edad_numero >= 50) {
    recargo_total += precio_base * edad_50
  }

  // Recargo por edad del conyuge
  if ("SI" == casado.toUpperCase()) {
    if (edad_conyuge_numero >= 18 && edad_conyuge_numero < 25) {
      recargo_total += precio_base * casado_18
    } else if (edad_conyuge_numero >= 25 && edad_conyuge_numero < 50) {
      recargo_total += precio_base * casado_25
    } else if (edad_conyuge_numero >= 50) {
      recargo_total += precio_base * casado_50
    }
  }

  // Recargo por cantidad de hijos
  recargo_total += (precio_base * hijos_recargo) * cantidad_hijos_numero

  precio_final = precio_base + recargo_total

  alert("Para el asegurado " + nombre)
  alert("El recargo total será de: Q." + recargo_total)
  alert("El precio final será de: Q." + precio_final)
}
