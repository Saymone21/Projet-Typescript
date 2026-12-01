class Rectangle {
    largeur : number;
    longueur : number;

    constructor(nlargeur: number, nlongeur: number) {
        this.largeur = nlargeur;
        this.longueur = nlongeur;
    }

    getSurface() : number {
        return this.largeur*this.longueur
    }

    getPerimetre() : number {
        return (this.largeur+this.longueur)*2
    }
}

let rect1 = new Rectangle (5, 10);
console.log(rect1.getSurface());
console.log(rect1.getPerimetre());