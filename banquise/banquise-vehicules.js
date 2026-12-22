/* AJOUTER UN VÉHICULE = un bloc BQ_vehicule(id, nom, dessin). Tout est dessiné en code.
   Repère : centre en (0,0), nez vers le haut (y négatif), environ x -45..45 et y -95..95.
   dessin reçoit : g (canvas), couleur, volant (-1..1), t (ms), boost (0..1), vitesse (km/h).
   F1 et phoque : leur dessin reste dans banquise-dessins.js. */
window.BQ_VEHICULES=[];
function BQ_vehicule(id,nom,dessin){BQ_VEHICULES.push({id:id,nom:nom,dessin:dessin})}

/* Outils de dessin */
function rond(g,x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()}
function rect(g,x,y,w,h,c,arrondi){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,arrondi||0);g.fill()}
function forme(g,chemin,c){g.fillStyle=c;g.fill(new Path2D(chemin))}

BQ_vehicule("f1","F1");
BQ_vehicule("phoque","Phoque");

/* Exemple : retire les deux lignes qui ouvrent et ferment le commentaire pour l'activer. */
/*
BQ_vehicule("luge","Luge",function(g,couleur,volant,t,boost){
 rect(g,-34,-60,8,130,"#8a5a2b",4);                        // patin gauche
 rect(g,26,-60,8,130,"#8a5a2b",4);                         // patin droit
 forme(g,"M0 -90L28 -45V65H-28V-45Z",couleur);             // coque
 rond(g,volant*5,10,16,16,"#222");                         // tête du pilote
 if(boost>.1)rond(g,0,82,8,12+Math.sin(t/40)*4,"#ffb020"); // flamme
});
*/
