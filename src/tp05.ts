class Departement {
    codeDepartement : number;
    nomDepartement : string;

    constructor(cd: number, nomDep: string){
        this.codeDepartement = cd;
        this.nomDepartement = nomDep;
    }
}

let dep1 = new Departement(34,"Herault");
console.log(dep1);

class Ville {
    nom : string;
    population : number;
    departement : Departement ;

    constructor(nomVille: string, pop:number, dep: Departement){
        this.nom = nomVille;
        this.population = pop;
        this.departement = dep
    }
}

let ville1 = new Ville("Montpellier", 300000,dep1);
console.log(ville1);