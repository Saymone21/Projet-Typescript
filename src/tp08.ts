class CompteBancaire {
    numero : string;
    solde : number;


    constructor (nvNum : string, nvSolde : number) {
        this.numero = nvNum;
        this.solde = nvSolde;
    }

    getNumero() {
        return this.numero;
    } 
    getSolde() {
        return this.solde;
    }
    setNumero(nvNum : string){
        this.numero = nvNum;
    }
    setSolde(nvSolde : number){
        this.solde = nvSolde;
    }

}

let c1 = new CompteBancaire ("ABC1234", 1500.0);
console.log(c1);

c1.setNumero("ABCD1234");
c1.setSolde(1562.5);

console.log(c1.getNumero(), c1.getSolde());