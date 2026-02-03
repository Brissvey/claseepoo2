"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// ejercicios de clase 2
class gym {
    constructor(peso, estatura) {
        this.peso = peso;
        this.estatura = estatura;
    }
    IMC() {
        let estado;
        let imc = ((this.peso) / (this.estatura * this.estatura));
        if (imc < 18.5) {
            estado = "bajo";
        }
        else if (imc >= 18.5 && imc <= 24.9) {
            estado = "noraml";
        }
        else if (imc >= 25 && imc <= 29.9) {
            estado = "sobre peso";
        }
        else if (imc >= 30) {
            estado = "obesidad";
        }
        console.log("El Imc es de: " + imc + " y su estado es: " + estado);
    }
}
let cliente = new gym(105, 1.76);
cliente.IMC();
//ejercio numero 2
class conversor {
    constructor(temp) {
        this.temp = temp;
    }
    FC() {
        let celsius = ((this.temp - 32) * 1.8);
        console.log("fahrenheit a celsius: " + celsius);
    }
    CF() {
        let farenheit = ((this.temp * (9 / 5)) + 32);
        console.log("celsius a fahrenheit: " + farenheit);
    }
    KF() {
        let farenheit = (((this.temp - 273.15) * (9 / 5)) + 32);
        console.log("Kelvin a fahrenheit: " + farenheit);
    }
    KC() {
        let celsius = this.temp - 273.15;
        console.log("Kelvin a calsius: " + celsius);
    }
}
let aire = new conversor(45);
aire.CF();
// ejercio 4 
class instituto {
    constructor(falta, nomber) {
        this.falta = falta;
        this.nombre = nomber;
    }
    seleccion() {
        if (this.falta == 1) {
            console.log(this.nombre + " llegada tardia $1");
        }
        else if (this.falta == 2) {
            console.log(this.nombre + " Caminar por los pasillos en horas de clase $3");
        }
        else if (this.falta == 3) {
            console.log(this.nombre + " No andar vestimenta apropiada $5");
        }
        else if (this.falta == 4) {
            console.log(this.nombre + " no hacer uso adecuado de las instalaciones $10");
        }
        else {
            console.log("falta no validad");
        }
    }
}
let estudiante = new instituto(3, "Brissvey calderon");
estudiante.seleccion();
//# sourceMappingURL=index.js.map