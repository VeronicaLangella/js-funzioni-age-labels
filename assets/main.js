console.log("file caricato");


function getLabel(age) {

    if (typeof (age) !== "number") {
        console.log("Il valore non è un numero");
    }

    if ((age) < 0) {
        console.log("Il valore inserito non è consentito");
    }

    if (age < 18) {
        return "Minorenne";
    } else if (age >= 18 && age <= 35) {
        return "Giovane Adulto";
    } else if (age >= 36 && age <= 60) {
        return "Adulto";
    } else if (age > 60) {
        return "Senior";
    }
} console.log(getLabel(25));