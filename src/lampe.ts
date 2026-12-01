class Lampe {
    allumee:boolean = false;

    allumer(){
        this.allumee = true; 
    }

    eteindre(){
        this.allumee = false;
    }

    estAllumee() : boolean {
            return this.allumee;
        } 
}

let lampe = new Lampe();
console.log(lampe.estAllumee());
lampe.allumer();
console.log(lampe.estAllumee());
lampe.eteindre();
console.log(lampe.estAllumee());