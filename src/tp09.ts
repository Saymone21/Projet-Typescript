class CompteBancaire {
    protected numero : string;
    protected solde : number;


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

class CompteTaux extends CompteBancaire {
    private taux : number ;

    constructor (nvNum: string, nvSolde: number, nvTaux: number) {
        super(nvNum,nvSolde)
        this.taux = nvTaux;
    }

    afficherInfos(){
        console.log(this.numero, this.solde, this.taux)
    }

    getTaux() {
        return this.taux;
    }

    setTaux(nvTaux: number) {
        this.taux = nvTaux;
    }
}

let tabComptes : CompteBancaire[] = [new CompteBancaire("ACD", 105.0), new CompteTaux("UJKI", 1500.6, 2.0), new CompteBancaire("TGB", 897.6)];

for (let cpt of tabComptes) {
    console.log(cpt);
}