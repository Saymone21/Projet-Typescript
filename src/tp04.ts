class Departement {
    codeDepartement !: number;
    nomDepartement !: string;
}

let dep1 = new Departement();
dep1.codeDepartement = 34;
dep1.nomDepartement = "Herault";

class Ville {
    nom !: string;
    population !: number;
    departement !: Departement ;
}

let ville1 = new Ville();
    ville1.nom = "Montpellier";
    ville1.population = 300000;
    ville1.departement = dep1;

console.log(ville1);