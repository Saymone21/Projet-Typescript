class Theatre {
    nom : string ;
    capaciteMax: number ;
    nbclients : number ;
    recette : number ;

    constructor(nom : string, capaciteMax : number, nbclients : number, recette : number) {
        this.nom = nom;
        this.capaciteMax = capaciteMax;
        this.nbclients = 0;
        this.recette = 0 ;
    }

    inscrire(nouveauclients : number, prixPlace : number){
        if (this.nbclients + nouveauclients <= this.capaciteMax) {
            this.nbclients += nouveauclients;
            this.recette += nouveauclients * prixPlace ;
        } else {
            console.log("Erreur, la capacité maximale du théatre est atteinte")
        }
    }
}

let theatre1 = new Theatre("Olympia", 1000, 0, 0);
theatre1.inscrire(100,10);
console.log(theatre1.nbclients);
console.log(theatre1.recette);

theatre1.inscrire(500,15);
console.log(theatre1.nbclients);
console.log(theatre1.recette);

theatre1.inscrire(400,8);
console.log(theatre1.nbclients);
console.log(theatre1.recette);

theatre1.inscrire(200,10);
console.log(theatre1.nbclients);
console.log(theatre1.recette);
