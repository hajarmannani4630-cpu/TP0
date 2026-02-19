const notes = [12, 8, 15, 10, 7];

let somme = 0;
for (let i = 0; i < notes.length; i++) {
    somme += notes[i];
}
let moyenne = somme / notes.length;
console.log("Moyenne : " + moyenne);

let meilleureNote = notes[0];
for (let i = 1; i < notes.length; i++) {
    if (notes[i] > meilleureNote) {
        meilleureNote = notes[i];
    }
}
console.log("Meilleure note : " + meilleureNote);

let compteur = 0;
for (let i = 0; i < notes.length; i++) {
    if (notes[i] >= 10) {
        compteur++;
    }
}
console.log("Nombre de notes ≥ 10 : " + compteur);