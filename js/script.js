function scrivi() {
  let spinner;
  spinner=document.getElementById("spinner");
  spinner.style.display="none";
  //INPUT
  //Recupero valore input
  let number;
  let conta = 0;
  let p;
  let divisori = [];
  //v.push[];
  number = document.getElementById("numero").value;

  p = document.getElementById("p-risultato");
  p2 = document.getElementById("p-risultato2");
  for (let i = 1; i <= number; i++) {
    if (number % i == 0) {
      divisori.push(i);
    }
  }

  conta=divisori.length;

  if (number == 0) {
    p.innerHTML = "Il numero 0 non ha divisori";
    p.style.backgroundColor = "white";
  } else if (number > 0) {
    if (conta == 1) {
      p.innerHTML = "Il divisore è " + conta +": <br>"+divisori+ ". Il numero è primo";
      p.style.backgroundColor = "red";
    } else if (conta == 2) {
      p.innerHTML = "I divisori sono " + conta +":<br> "+divisori+ ". Il numero è primo";
      p.style.backgroundColor = "red";
    } else {
      p.innerHTML = "I divisori sono " + conta +":<br> "+divisori;
      p.style.backgroundColor = "white";
    }
  } else {
    p.innerHTML = "Errore! Inserire numeri positivi!";
    p.style.backgroundColor = "white";
  }
}
