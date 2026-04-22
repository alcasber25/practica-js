// ejercicio 2

function puedeVotar (edad) {
if (edad>=18) {
    return 'Puede votar';
}
else {
    return 'No puede votar'
}
}

console.log (puedeVotar ('edad'))

console.log (puedeVotar (0))
console.log (puedeVotar (29))
console.log (puedeVotar (17))


// ejercicio 3

function mayorDeDos (num1, num2) {
    if (num1>num2) {
        return num1 + " es mayor que " + num2
    }
    else if (num1<num2) {
        return num1 + " es menor que " + num2
    }
    else {
        return num1 + " es igual a " + num2
    }
}

console.log (mayorDeDos ("num1", "num2"))

console.log (mayorDeDos (20, 13))
console.log (mayorDeDos (14, 16))
console.log (mayorDeDos (8, 8))


// ejercicio 4 
function esDivisiblePorCinco (num) {
    if (num%5 == 0) {
        return true
    }
    else {
        return false
    }
}

console.log (esDivisiblePorCinco ("num"))

console.log (esDivisiblePorCinco (25))
console.log (esDivisiblePorCinco (24))

// ejercicio 5
function clasificarNota (nota) {
    if (nota >= 90&& nota<= 100){
        return "Excelente"}
    else if (nota >= 70 && nota< 90) {
        return "Buena"}
    else if (nota >= 50 && nota< 70) {
        return "Regular"}
    else if (nota > 50) {
        return "Insuficiente"}
    else {
        return "No valido"}
}

console.log (clasificarNota (100))
console.log (clasificarNota (75))
console.log (clasificarNota (50))
console.log (clasificarNota (200))