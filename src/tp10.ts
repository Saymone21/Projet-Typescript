abstract class Operation {
    protected date : string;
    protected montant : number;

    constructor(date:string, montant: number) {
        this.date = date;
        this.montant = montant;
    }
    getDate() {
        return this.date;
    }
    getMontant() {
        return this.montant;
    }

    abstract getType(): string;
}

class Credit extends Operation {

    constructor(date:string, montant: number) {
        super(date, montant);
    }

    getType(){
        return "Credit";
    }    
}

class Debit extends Operation {

    constructor(date:string, montant: number) {
        super(date, montant);
    }

    getType(){
        return "Debit";
    }
}

let operations = [new Credit("01/01/2026", 1500), new Debit ("03/11/2026", 850), new Credit ("01/11/2026", 125), new Debit("03/11/2026", 67.8)];

let somme = 0;
for (let i=0; i<operations.length; i++){
    //console.log(operations[i].getType(), operations[i].getDate(), operations[i].getMontant());
    if (operations[i].getType()==="Debit"){
        somme -= operations[i].getMontant();
    }
    else if (operations[i].getType()==="Credit") {
        somme += operations[i].getMontant();
    }
    else {
        console.log("Opération de type inconnu :"+operations[i]);
    }
}
console.log("Le montant restant sur votre compte est : ", somme);


class CalculMoyenne {

    private nombres : number[] = [];

    ajouterNombre(nombre : number){
        this.nombres.push(nombre);
    }

    getMoyenne() : number {
        let somme = 0;
        for (let nombre of this.nombres){
            somme +=nombre;
        }
        return somme/this.nombres.length;
    }
}

let calc = new CalculMoyenne();
calc.ajouterNombre(12);
calc.ajouterNombre(15);
calc.ajouterNombre(8);
let moyenne = calc.getMoyenne();
console.log(moyenne);