/* Décor banquise, murs et pouvoirs (carrés de glace) */
(function(){
var plaques,glisse,T,C,on,dire,cubes,objets,deco,pingouins,temps=0;
var NOM={boost:"🚀",turbo:"⚡",missile:"🐟",guide:"🎯",huile:"🧊",bouclier:"🛡️"};
/* plus on est loin derrière, meilleurs sont les cadeaux */
var LOTS=[["huile","huile","bouclier","boost"],["boost","missile","bouclier","huile"],["turbo","turbo","guide","guide","missile"]];
function cote(i,d){var P=T.P,N=P.length,a=P[i],b=P[(i+1)%N],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[a[0]-(b[1]-a[1])/l*d,a[1]+(b[0]-a[0])/l*d]}
function pres(a,x,y,r){return(a[0]-x)**2+(a[1]-y)**2<r*r}
function oval(g,x,y,a,b,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}
function emoji(g,x,y,t,s){g.save();g.translate(x,y);g.scale(s/40,s/40);g.font="40px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(t,0,0);g.restore()}
function pingouin(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);oval(g,-.8,2.1,.8,.4,"#ff9d2e");oval(g,.8,2.1,.8,.4,"#ff9d2e");oval(g,0,0,1.8,2.3,"#17202e");oval(g,0,.4,1.2,1.6,"#fff");oval(g,-.6,-1.1,.3,.3,"#000");oval(g,.6,-1.1,.3,.3,"#000");oval(g,0,-.5,.5,.35,"#ff9d2e");g.restore()}
function igloo(g,x,y){g.save();g.translate(x,y);oval(g,0,0,7,7,"#b9def0");oval(g,0,0,5.6,5.6,"#fff");oval(g,0,0,3,3,"#d8eef8");oval(g,0,6,2,2,"#24455c");g.restore()}
function glacon(g,x,y){g.fillStyle="#9fdcf5";g.beginPath();g.moveTo(x-6,y+4);g.lineTo(x-2,y-7);g.lineTo(x+2,y-2);g.lineTo(x+4,y-5);g.lineTo(x+7,y+4);g.fill()}
function toucher(c){if(c.bouclier>0){c.bouclier=0;return}c.toupie=1.3;c.v*=.35;c.turbo=0}
function donner(c,o){c.obj=o;dire(c.j.id,o?NOM[o]:"")}
window.BQP={
 init:function(t,voitures,opt,envoyer){
  T=t;C=voitures;on=opt.pouv;dire=envoyer;objets=[];cubes=[];deco=[];pingouins=[];
  var P=T.P,N=P.length;
  function places(l){return(l||[]).map(function(f){var i=Math.floor(f*N);return{p:P[i],i:i}})}
  plaques=places(T.c.plaques);glisse=places(T.c.glisse);
  C.forEach(function(c){c.obj=null;c.turbo=c.toupie=c.bouclier=0;c.appui=0});
  if(on)for(var k=1;k<9;k++){var i=Math.floor(k*N/9);[-4.5,0,4.5].forEach(function(d){cubes.push({p:cote(i,d),r:0})})}
  for(var i=0;i<N;i+=7){var p=cote(i,(i%2?1:-1)*(22+i*13%11));
   if(!P.some(function(q){return pres(q,p[0],p[1],19)}))deco.push({p:p,k:i/7%3})}
  if(T.c.traversee)for(var k=1;k<6;k++)pingouins.push({i:Math.floor((k+.5)*N/6),f:k*1.7});
 },
 sol:function(g,c){
  function trait(l,col,tirets){g.lineWidth=l;g.strokeStyle=col;g.setLineDash(tirets||[]);g.stroke(T.path)}
  trait(84,"#bfe6f7");trait(76,"#eef9ff");
  g.lineCap="butt";trait(25,"#e0483c");trait(25,"#fff",[4,4]);
  g.lineCap="round";trait(22.4,"#4f9a62");trait(14.9,"#fff");trait(14,"#3b4350");trait(.35,"#ffffff55",[3,6]);g.setLineDash([]);
  glisse.forEach(function(z){oval(g,z.p[0],z.p[1],7,7,"#bfefffaa");oval(g,z.p[0]-2,z.p[1]-2,2.5,1,"#fff")});
  plaques.forEach(function(z){var n=T.P[(z.i+1)%T.P.length];g.save();g.translate(z.p[0],z.p[1]);g.rotate(Math.atan2(n[0]-z.p[0],z.p[1]-n[1]));g.fillStyle="#ff8a1f";g.fillRect(-5,-5,10,10);
   for(var k=0;k<3;k++){var y=3-((temps*9+k*3.3)%10)+2;g.fillStyle="#fff";g.beginPath();g.moveTo(-3,y+1.5);g.lineTo(0,y-1);g.lineTo(3,y+1.5);g.lineTo(0,y+.3);g.fill()}g.restore()});
  deco.forEach(function(d){var x=d.p[0],y=d.p[1];if(!pres(d.p,c.x,c.y,170))return;
   if(d.k<1)igloo(g,x,y);else if(d.k<2){pingouin(g,x,y,1.6);pingouin(g,x+4,y+2,1)}else glacon(g,x,y)});
 },
 objets:function(g){
  cubes.forEach(function(q){if(q.r>0)return;g.save();g.translate(q.p[0],q.p[1]);g.rotate(temps*2);g.fillStyle="#7fe3ffcc";g.strokeStyle="#fff";g.lineWidth=.3;g.beginPath();g.roundRect(-1.6,-1.6,3.2,3.2,.7);g.fill();g.stroke();g.restore()});
  objets.forEach(function(o){if(o.t==="huile"){oval(g,o.x,o.y,3,3,"#aee8ffdd");oval(g,o.x-.8,o.y-.8,1,.6,"#fff")}else emoji(g,o.x,o.y,NOM[o.t],4)});
  pingouins.forEach(function(p){pingouin(g,p.x||0,p.y||0,1.3)});
 },
 angle:function(c){return c.toupie>0?c.toupie*14:0},
 voiture:function(g,c){
  if(c.bouclier>0){oval(g,c.x,c.y,4,4,"#7fd4ff66")}
  if(c.turbo>0)emoji(g,c.x-Math.sin(c.a)*4,c.y+Math.cos(c.a)*4,"🔥",3);
 },
 /* mur : on glisse le long sans pouvoir le traverser */
 mur:function(c,dt){
  if(plaques.some(function(z){return pres(z.p,c.x,c.y,6)}))c.turbo=Math.max(c.turbo,.8);
  if(glisse.some(function(z){return pres(z.p,c.x,c.y,7)}))c.a+=c.st*dt*.9*Math.min(1,c.v/100);
  var p=T.P[c.idx],dx=c.x-p[0],dy=c.y-p[1],d=Math.hypot(dx,dy);
  if(d>10){c.x=p[0]+dx*10/d;c.y=p[1]+dy*10/d;c.v*=Math.pow(.5,dt)}
  if(c.turbo>0){c.turbo-=dt;c.v=Math.min(400,c.v+220*dt)}
 },
 maj:function(dt,rang){
  temps+=dt;var P=T.P,N=P.length;
  pingouins.forEach(function(p){var q=cote(p.i,Math.sin(temps*.9+p.f)*12);p.x=q[0];p.y=q[1];C.forEach(function(c){if(!c.fini&&c.toupie<=0&&pres(q,c.x,c.y,2.8))toucher(c)})});
  C.forEach(function(c){
   c.toupie-=dt;c.bouclier-=dt;var b=c.o.k[4]||0,neuf=b&&!c.appui;c.appui=b;
   if(c.fini)return;
   if(neuf&&c.obj&&c.toupie<=0){var o=c.obj,sx=Math.sin(c.a),sy=-Math.cos(c.a);donner(c,null);
    if(o==="boost")c.turbo=1.2;else if(o==="turbo")c.turbo=3;else if(o==="bouclier")c.bouclier=9;
    else if(o==="huile")objets.push({t:o,x:c.x-sx*6,y:c.y-sy*6,vie:25});
    else objets.push({t:o,x:c.x+sx*5,y:c.y+sy*5,vx:sx*130,vy:sy*130,vie:o==="guide"?8:2,de:c,i:c.idx,cible:rang[rang.indexOf(c)-1]})}
   cubes.forEach(function(q){if(q.r<=0&&pres(q.p,c.x,c.y,3)){q.r=4;
    if(!c.obj){var n=C.length>1?rang.indexOf(c)/(C.length-1):.5,l=LOTS[Math.round(n*2)];donner(c,l[Math.random()*l.length|0])}}});
  });
  cubes.forEach(function(q){q.r-=dt});
  objets=objets.filter(function(o){
   o.vie-=dt;
   if(o.t==="guide"&&o.cible){var c=o.cible;
    if(pres([o.x,o.y],c.x,c.y,18)){var d=Math.hypot(c.x-o.x,c.y-o.y)||1;o.x+=(c.x-o.x)/d*150*dt;o.y+=(c.y-o.y)/d*150*dt}
    else{o.i=(o.i+150*dt/4)%N;var p=P[o.i|0];o.x=p[0];o.y=p[1]}}
   else if(o.t!=="huile"){o.x+=o.vx*dt;o.y+=o.vy*dt}
   var t=C.find(function(c){return c!==o.de&&!c.fini&&pres([o.x,o.y],c.x,c.y,3.2)});
   if(t)toucher(t);
   return !t&&o.vie>0;
  });
 }
};
})();
