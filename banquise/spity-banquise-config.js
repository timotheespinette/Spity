/* Ajouter un circuit ou un véhicule = ajouter un objet ici.
   image : "" tant que tu n'as pas d'image. */
window.BQ_CIRCUITS=[
 {id:"spa",nom:"Spa-Francorchamps",couleur:"#2d4f2b",image:"",rot:-20,
  /* L = ligne droite (mètres) ; D / G = virage droite / gauche (degrés, rayon). La boucle se ferme seule. */
  trace:[["L",250],["D",145,20],["L",450],["G",40,95],["D",50,135],["G",25,180],["L",840],["D",85,42],["L",35],["G",80,38],["L",65],["D",80,85],["L",330],["D",150,52],["L",290],["G",85,65],["L",350],["G",110,125],["L",420],["D",80,45],["L",45],["G",65,55],["L",320],["D",75,65],["L",260],["D",115,120],["L",680],["G",25,400],["L",640],["D",90,25],["L",20],["G",80,30]]}
];
/* image : PNG vu de dessus, nez vers le haut. masque : PNG de même taille, seules les zones à colorer sont opaques. */
window.BQ_VEHICULES=[
 {id:"f1",nom:"F1",image:"",masque:""},
 {id:"phoque",nom:"Phoque",image:"",masque:""}
];
