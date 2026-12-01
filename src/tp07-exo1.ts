class Commande {
    article : string;
    nombre : number;
    prixUnitaire : number;

    constructor (article: string, nombre : number, prixUnitaire : number) {
        this.article = article;
        this.nombre = nombre ;
        this.prixUnitaire = prixUnitaire;
    }
    
    getCoutTotal () {
        return this.nombre*this.prixUnitaire;
    }
}

let commande1 = new Commande("T-shirt", 1, 25);
let cout1 = commande1.getCoutTotal();
console.log(cout1);

let commande2 = new Commande("Jean", 3, 50);
let cout2 = commande2.getCoutTotal();
console.log(cout2);