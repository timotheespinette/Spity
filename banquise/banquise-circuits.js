/* AJOUTER UN CIRCUIT = copier un bloc BQ_circuit.
   L = ligne droite (mètres) ; D / G = virage droite / gauche (degrés, rayon).
   options : rot (rotation), image (fond de la carte du menu). */
window.BQ_CIRCUITS=[];
function BQ_circuit(nom,couleur,trace,options){
 BQ_CIRCUITS.push(Object.assign({nom:nom,couleur:couleur,trace:trace,rot:0,image:""},options));
}
/* Carte familiale : courte, en trèfle, avec des pingouins qui traversent */
(function(){var t=[];for(var i=0;i<4;i++)t.push(["L",90],["D",160,32],["L",40],["G",70,40]);
BQ_circuit("La Ronde des Pingouins","#2f86b0",t,{traversee:true});})();

/* plaques : accélérateurs ; glisse : verglas. Valeurs = position sur le tour, de 0 à 1. */
function BQ_boucle(n,morceau){var t=[];for(var i=0;i<n;i++)t=t.concat(morceau);return t}
BQ_circuit("Le Glacier des Orques","#14506e",BQ_boucle(2,[["L",220],["D",90,40],["L",60],["G",60,50],["L",40],["D",150,35],["L",50]]),{plaques:[.08,.33,.58,.83],glisse:[.22,.72]});
BQ_circuit("L'Île aux Manchots","#2a7d9c",BQ_boucle(3,[["L",130],["D",60,50],["G",50,45],["D",110,30],["L",30]]),{plaques:[.05,.38,.71],glisse:[.2,.53,.86],traversee:true});

BQ_circuit("Spa-Francorchamps","#1d5f85",
 [["L",250],["D",145,20],["L",450],["G",40,95],["D",50,135],["G",25,180],["L",840],["D",85,42],["L",35],["G",80,38],["L",65],["D",80,85],["L",330],["D",150,52],["L",290],["G",85,65],["L",350],["G",110,125],["L",420],["D",80,45],["L",45],["G",65,55],["L",320],["D",75,65],["L",260],["D",115,120],["L",680],["G",25,400],["L",640],["D",90,25],["L",20],["G",80,30]],
 {rot:-20});
