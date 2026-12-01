class Facture {
    consommation : number ;
    coutKwh : number;

    constructor (conso : number , cout : number) {
        this.consommation = conso;
        this.coutKwh = cout;
    }

    getMontant(): number {
        return this.consommation * this.coutKwh;
    }

}

let facture1 = new Facture(125, 0.05);
let cout1 = facture1.getMontant();
console.log(cout1);

let facture2 = new Facture (250,0.50);
let cout2 = facture2.getMontant();
console.log(cout2);
