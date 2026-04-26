const upButton = document.querySelector(".up-compteur");
const resetButton = document.querySelector(".reset-compteur");
const downButton = document.querySelector(".down-compteur");
const compteur = document.querySelector(".compteur");
let compteurValue = 0;

compteur.textContent = compteurValue;
const changeValueCompteur = (e) => {
  const btnClicked = e.target;
  if (btnClicked.dataset.moins === "down" && compteur.textContent == 0) {
    alert("Vous ne pouvez effectuer cette action sur le compteur");
  } else {
    if (btnClicked.dataset.plus === "up") {
      compteurValue++;
      compteur.textContent = compteurValue;
      isPositif();
    } else if (btnClicked.dataset.res === "reset") {
      compteurValue = 0;
        compteur.style.color = "black";
      compteur.textContent = compteurValue;
    } else {
      compteurValue--;
      compteur.textContent = compteurValue;
      isPositif();
    }
  }
};

const isPositif = () => {
  let valueCompteur = compteur.textContent;
  if (valueCompteur % 2 == 0) {
    compteur.style.color = "green";
  }else if(compteur.textContent == 0){
    compteur.style.color = "black";
  }else {
    compteur.style.color = "red";
  }
};

upButton.addEventListener("click", changeValueCompteur);
resetButton.addEventListener("click", changeValueCompteur);
downButton.addEventListener("click", changeValueCompteur);
