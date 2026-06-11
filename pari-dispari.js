let sommaDispari = 0;
let contatoreDispari = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  } else {
    sommaDispari += i;
    contatoreDispari++;
  }
}

let mediaDispari = sommaDispari / contatoreDispari;
console.log("La media dei numeri dispari è: " + mediaDispari);
