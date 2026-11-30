type Apprenant = {
    nom: string,
    age: number,
    moyenne: number,
}


let tabApprenants : Apprenant[] = [
    {nom: "Alice", age: 22, moyenne: 15},
    {nom:"Bob", age:17, moyenne: 9},
    {nom:"Charlie", age: 25, moyenne: 12},
    {nom:"Diana", age: 19, moyenne: 18},
    {nom:"Eric", age: 16, moyenne: 14}
];

let tabAdmis = tabApprenants.filter(a => a.moyenne >= 10);
let tabNomsAdmis = tabApprenants.filter (a => a.moyenne>=10).map(a => a.nom);

for (let i=0; i < tabAdmis.length; i++) {
    console.log(tabAdmis[i]);
}

tabNomsAdmis.forEach(n => console.log(n));
