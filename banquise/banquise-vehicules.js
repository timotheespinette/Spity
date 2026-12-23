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

/* Manchot : glisse sur le ventre */
BQ_vehicule("manchot","Manchot",function(g,couleur,volant,t,boost,vitesse){
 var v=Math.min(1,vitesse/200),bat=Math.sin(t/90)*.18*v;
 g.save();g.rotate(volant*.16+Math.sin(t/160)*.04*v);
 if(boost>.1)[-28,0,28].forEach(function(x,i){rect(g,x,65+(t/3+i*31)%50,4,30,"#dffaff",2)});
 [-1,1].forEach(function(s){                                   // pattes et ailerons
  rond(g,s*16,70+Math.sin(t/70+s*2)*7*v,11,17,"#ff9d2e");
  g.save();g.translate(s*29,-22);g.scale(s,1);g.rotate(.5+boost*.75-s*volant*.7+bat);forme(g,"M-4 -8C22 -10 44 6 50 26C34 26 12 16 -4 10Z","#17202e");g.restore();
 });
 rond(g,0,8,36,62,"#17202e");rond(g,0,14,24,50,"#f4f8fb");
 rect(g,-28,-37,56,13,couleur,6);                              // écharpe
 forme(g,"M14 -30Q"+(34+Math.sin(t/80)*14*v)+" 6 "+(24+Math.sin(t/110)*18*v-volant*20)+" "+(30+boost*30)+"L12 "+(18+boost*30)+"Z",couleur);
 var x=volant*11;rond(g,x,-58,25,25,"#17202e");
 [-1,1].forEach(function(s){rond(g,x+s*10,-62,7,8,"#fff");rond(g,x+s*10+volant*3,-64,3,4,"#000")});
 forme(g,"M"+(x-9)+" -76L"+(x+volant*8)+" -96L"+(x+9)+" -76Z","#ff9d2e");
 g.restore();
});

/* Orque : nageoires qui braquent, queue qui bat */
BQ_vehicule("orque","Orque",function(g,couleur,volant,t,boost,vitesse){
 var v=Math.min(1,vitesse/200),q=Math.sin(t/(boost>.1?60:130))*(4+12*v);
 if(boost>.1)for(var i=0;i<9;i++){var a=(t/300+i/9)%1;rond(g,(i%3-1)*(14+a*40),55+a*90,4+a*7,4+a*7,"rgba(220,248,255,"+(1-a)+")")}
 g.save();g.rotate(volant*.14);
 g.save();g.translate(0,62);g.rotate((q-volant*22)*.02);forme(g,"M-8 -12L8 -12L6 14Q28 18 36 38Q14 36 0 26Q-14 36 -36 38Q-28 18 -6 14Z","#101722");g.restore();
 [-1,1].forEach(function(s){g.save();g.translate(s*28,-16);g.scale(s,1);g.rotate(.25+boost*.6-s*volant*.6);forme(g,"M-4 -12C24 -8 40 10 38 28C20 30 4 14 -4 8Z","#101722");g.restore()});
 forme(g,"M0 -96C26 -90 36 -50 32 -14C28 24 14 50 8 62H-8C-14 50 -28 24 -32 -14C-36 -50 -26 -90 0 -96Z","#101722");
 [-1,1].forEach(function(s){rond(g,s*18,-58,7,13,"#fff");rond(g,s*16,-62,2.5,3,"#000");rond(g,s*25,8,5,20,"#fff")});
 rect(g,-30,-34,60,10,couleur,5);
 forme(g,"M-5 -22L"+(-volant*14+q*.3)+" 30L5 -22Z","#3a475c");   // aileron dorsal
 g.restore();
});

BQ_vehicule("phoque","Phoque");
BQ_vehicule("f1","F1");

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
