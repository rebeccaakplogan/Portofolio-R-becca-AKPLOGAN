document.getElementById("downloadCV").addEventListener("click", function () {
    const link = document.createElement("a");
    link.href = "CV_Rébecca _AKPLOGAN_2025.pdf"; 
    link.download = "CV_Rébecca _AKPLOGAN_2025.pdf";
    link.click();
  });
  
  function verif_age(){
    const age= prompt("Quel est votre âge ?");
    const agenombre= Number(age);
    if (agenombre<18){
       alert("Vous êtes mineur");
    }else{
       alert("Vous êtes majeur")
    }
}

function verifmois(){
    const mois = prompt("Veuillez entrer un numéro :");
    const Mois = Number(mois);

    let ChoixMois = "";

    switch (Mois) {

        case 1: ChoixMois = "Janvier"; break;
        case 2: ChoixMois = "Février"; break;
        case 3: ChoixMois = "Mars"; break;
        case 4: ChoixMois = "Avril"; break;
        case 5: ChoixMois = "Mai"; break;
        case 6: ChoixMois = "Juin"; break;
        case 7: ChoixMois = "Juillet"; break;
        case 8: ChoixMois = "Août"; break;
        case 9: ChoixMois = "Septembre"; break;
        case 10: ChoixMois = "Octobre"; break;
        case 11: ChoixMois = "Novembre"; break;
        case 12: ChoixMois = "Décembre"; break;
        default: ChoixMois = "Numéro invalide"; 
        
        
    }

    alert(Mois + " correspond à" + " " + ChoixMois);
}

function devinerNombre(){
    const nbrMagique = Math.floor(Math.random() * 100 ) ;
    let nbrDevine;

    do {
        nbrDevine = Number(prompt("Veuillez deviner un nombre secret entre 1 et 100 :"));
        if (nbrDevine < nbrMagique ){

            alert (" Ce nombre est trop petit !");

        }else if (nbrDevine > nbrMagique){

            alert (" Ce nombre est trop grand !");
        }else {

            alert(" Féliciations! Vous avez trouvé le nombre secret! ");
        }
           
    } while (nbrDevine !== nbrMagique);
}