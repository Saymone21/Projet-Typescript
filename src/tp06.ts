class Departement {
    codeDepartement : number;
    nomDepartement : string;

    constructor(cd: number, nomDep: string){
        this.codeDepartement = cd;
        this.nomDepartement = nomDep;
    }

    afficher(): void {
        console.log(this.codeDepartement + " " + this.nomDepartement.toUpperCase());
    }

    setCode (nvCode : number) : void {
        this.codeDepartement = nvCode ;
    }

    setNom(nvNom : string) : void {
        this.nomDepartement = nvNom;
    }

    getCode() : number {
        return this.codeDepartement ; 
    }

    getNom() : string {
        return this.nomDepartement ;
    }
}


let dep1 = new Departement(34,"Herault");
dep1.setNom("Herault")
console.log(dep1.getCode(), dep1.getNom());
dep1.afficher();




class Ville {
    nom : string;
    population : number;
    departement : Departement ;

    constructor(nomVille: string, pop:number, dep: Departement){
        this.nom = nomVille;
        this.population = pop;
        this.departement = dep;
    }
}

let ville1 = new Ville("Montpellier", 300000,dep1);
console.log(ville1);