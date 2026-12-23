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

/* Luge : patins qui braquent, pilote qui se penche, gerbes de neige */
BQ_vehicule("luge","Luge",function(g,couleur,volant,t,boost,vitesse){
 var v=Math.min(1,vitesse/200),saut=Math.sin(t/60)*1.5*v,penche=volant*14;
 if(v>.25)for(var i=0;i<10;i++){var a=(t/280+i/10)%1,s=i%2?1:-1;rond(g,s*(32+a*22)-volant*a*25,45+a*65,3+a*7,3+a*7,"rgba(255,255,255,"+(1-a)*v+")")}
 if(boost>.1)[-12,12].forEach(function(x){var l=(30+Math.sin(t/35+x)*9)*boost;forme(g,"M"+(x-9)+" 64L"+x+" "+(64+l*1.4)+"L"+(x+9)+" 64Z","#ff7a00");forme(g,"M"+(x-4)+" 64L"+x+" "+(64+l*.7)+"L"+(x+4)+" 64Z","#ffe14a")});
 g.save();g.translate(saut,0);g.rotate(volant*.1);
 [-1,1].forEach(function(s){g.save();g.translate(s*33,-30);g.rotate(volant*.35);forme(g,"M-4 -40Q0 -62 "+(-s*12)+" -58L"+(-s*10)+" -52Q-1 -54 4 -40V8H-4Z","#8fa3b5");g.restore();rect(g,s*33-4,-30,8,92,"#8fa3b5",4)});
 rect(g,-36,-30,72,7,"#5b3a1e",3);rect(g,-36,42,72,7,"#5b3a1e",3);
 [-20,-6,8].forEach(function(x){rect(g,x,-52,12,116,"#b97a3f",6)});
 rect(g,-24,48,48,12,couleur,5);
 var y=boost*14;                                        // le pilote se couche avec le boost
 forme(g,"M"+penche+" "+(10+y)+"Q"+(Math.sin(t/90)*18*v-volant*22)+" "+(48+y)+" "+(Math.sin(t/120)*22*v-volant*30)+" "+(72+y)+"L"+(penche+14)+" "+(14+y)+"Z","#e0483c");
 rond(g,penche*.6,8+y,21,27,couleur);
 [-1,1].forEach(function(s){rond(g,s*22+penche*.4,-12+y-s*volant*10,7,14,couleur);rond(g,s*22+penche*.4,-24+y-s*volant*10,7,7,"#222")});
 rond(g,penche,-6+y,17,17,"#f2c9a0");rond(g,penche,-2+y,17,14,"#2b6fd0");rond(g,penche,10+y,6,6,"#fff");
 g.restore();
});

BQ_vehicule("phoque","Phoque");
BQ_vehicule("f1","F1");
