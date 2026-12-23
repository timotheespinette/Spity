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
var fx=[];
function etoile(g,x,y,r,c){g.fillStyle=c;g.beginPath();for(var i=0;i<8;i++){var a=i*.785,d=i%2?r*.35:r;g.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}g.fill()}
function halo(g,x,y,r,rvb,a){var d=g.createRadialGradient(x,y,0,x,y,r);if(!d||!d.addColorStop)return;d.addColorStop(0,"rgba("+rvb+","+a+")");d.addColorStop(1,"rgba("+rvb+",0)");oval(g,x,y,r,r,d)}
function part(f,x,y,r,c,vie,vitesse){var a=Math.random()*7,v=Math.random()*(vitesse||0);fx.push({f:f,x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:r,c:c,vie:vie,max:vie})}
function eclat(x,y,cols,n){part("onde",x,y,11,"#fff",.45);for(var i=0;i<n;i++)part(i%2?"etoile":"rond",x,y,.6+Math.random()*1.4,cols[i%cols.length],.4+Math.random()*.5,28)}
function toucher(c){
 if(c.bouclier>0){c.bouclier=0;eclat(c.x,c.y,["#cff3ff","#5ac8ff"],24);return}
 c.toupie=1.3;c.v*=.35;c.turbo=0;c.flash=.45;eclat(c.x,c.y,["#ff5a1f","#ffd23d","#fff","#555"],34)}
function donner(c,o){c.obj=o;dire(c.j.id,o?NOM[o]:"")}
window.BQP={
 init:function(t,voitures,opt,envoyer){
  T=t;C=voitures;on=opt.pouv;dire=envoyer;objets=[];cubes=[];deco=[];pingouins=[];
  var P=T.P,N=P.length;
  function places(l){return(l||[]).map(function(f){var i=Math.floor(f*N);return{p:P[i],i:i}})}
  plaques=places(T.c.plaques);glisse=places(T.c.glisse);
  C.forEach(function(c){c.obj=null;c.flash=c.roul=0;c.turbo=c.toupie=c.bouclier=0;c.appui=0});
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
  cubes.forEach(function(q,n){if(q.r>0)return;var x=q.p[0],y=q.p[1],h=Math.sin(temps*3+n)*.3;
   halo(g,x,y,4,"120,230,255",.7);g.save();g.translate(x,y);g.rotate(temps*1.5+n);g.scale(1+h*.3,1+h*.3);
   g.fillStyle="#7fdcffdd";g.strokeStyle="#fff";g.lineWidth=.3;g.beginPath();g.roundRect(-1.7,-1.7,3.4,3.4,.6);g.fill();g.stroke();g.fillStyle="#ffffffaa";g.fillRect(-1.3,-1.3,1.1,.5);g.restore();
   emoji(g,x,y,"?",2.4);etoile(g,x+Math.cos(temps*4+n)*3,y+Math.sin(temps*4+n)*3,.6,"#fff")});
  objets.forEach(function(o){
   if(o.t==="huile"){halo(g,o.x,o.y,5,"180,240,255",.8);g.fillStyle="#9fe4ffcc";g.beginPath();for(var i=0;i<10;i++){var a=i*.628,r=i%2?2.6:3.8;g.lineTo(o.x+Math.cos(a)*r,o.y+Math.sin(a)*r)}g.fill();etoile(g,o.x+Math.sin(temps*3)*1.5,o.y-1,.9,"#fff");return}
   var guide=o.t==="guide",ang=Math.atan2(o.x-(o.ox===undefined?o.x-o.vx:o.ox),(o.oy===undefined?o.y-o.vy:o.oy)-o.y);
   halo(g,o.x,o.y,5,guide?"255,70,70":"255,170,40",.8);g.save();g.translate(o.x,o.y);g.rotate(ang);
   oval(g,0,2.6+Math.sin(temps*40)*.4,.8,1.6,"#ffd23d");oval(g,0,0,1.2,2.6,guide?"#e0322f":"#ff9d2e");oval(g,0,-1.3,.7,.9,"#fff");
   g.fillStyle="#17202e";g.beginPath();g.moveTo(-2.3,2.4);g.lineTo(0,0);g.lineTo(2.3,2.4);g.lineTo(0,1.6);g.fill();g.restore();
   if(guide&&o.cible){g.save();g.translate(o.cible.x,o.cible.y);g.rotate(temps*4);g.strokeStyle="#ff2d2d";g.lineWidth=.5;g.setLineDash([3,2]);g.beginPath();g.arc(0,0,5,0,7);g.stroke();g.setLineDash([]);g.restore()}
  });
  pingouins.forEach(function(p){pingouin(g,p.x||0,p.y||0,1.3)});
  fx.forEach(function(e){var k=e.vie/e.max;g.globalAlpha=Math.max(0,Math.min(1,k*1.5));
   if(e.f==="onde"){g.strokeStyle=e.c;g.lineWidth=k*1.5;g.beginPath();g.arc(e.x,e.y,(1-k)*e.r+1,0,7);g.stroke()}
   else if(e.f==="etoile")etoile(g,e.x,e.y,e.r*k,e.c);else oval(g,e.x,e.y,e.r*(1.4-k),e.r*(1.4-k),e.c);
   g.globalAlpha=1});
 },
 angle:function(c){return c.toupie>0?c.toupie*14:0},
 voiture:function(g,c){
  var sx=Math.sin(c.a),sy=-Math.cos(c.a);
  if(c.turbo>0){halo(g,c.x,c.y,7,"255,140,30",.6);
   [-1.1,1.1].forEach(function(d){var l=3+Math.random()*2.5,bx=c.x-sx*2.6-sy*d,by=c.y-sy*2.6+sx*d;
    [["#ff5a1f",.8,l],["#ffe14a",.4,l*.6]].forEach(function(f){g.strokeStyle=f[0];g.lineWidth=f[1];g.lineCap="round";g.beginPath();g.moveTo(bx,by);g.lineTo(bx-sx*f[2],by-sy*f[2]);g.stroke()})})}
  if(c.bouclier>0&&(c.bouclier>2||Math.sin(temps*20)>0)){halo(g,c.x,c.y,6,"90,200,255",.55);g.strokeStyle="#cff3ff";g.lineWidth=.35;
   [0,1].forEach(function(n){g.beginPath();for(var i=0;i<=6;i++){var a=i*1.047+temps*(n?-2:2),r=4.2-n*.6;g[i?"lineTo":"moveTo"](c.x+Math.cos(a)*r,c.y+Math.sin(a)*r)}g.stroke()})}
  if(c.toupie>0)for(var i=0;i<4;i++){var a=temps*7+i*1.57;etoile(g,c.x+Math.cos(a)*3.5,c.y+Math.sin(a)*2-2,1,"#ffe14a")}
 },
 /* écran du pilote : roulette du cadeau, objet tenu, flash et lignes de vitesse */
 hud:function(g,c,W,H){
  if(c.turbo>0){g.strokeStyle="#ffffff99";g.lineWidth=3;for(var i=0;i<22;i++){var a=i*.2856+Math.random()*.2,r=Math.min(W,H)*(.4+Math.random()*.15);g.beginPath();g.moveTo(W/2+Math.cos(a)*r,H/2+Math.sin(a)*r);g.lineTo(W/2+Math.cos(a)*(r+90),H/2+Math.sin(a)*(r+90));g.stroke()}}
  if(c.flash>0){g.fillStyle="rgba(255,60,40,"+c.flash+")";g.fillRect(0,0,W,H)}
  if(!c.obj)return;
  var l=Object.keys(NOM),roule=c.roul>0,s=1+(c.roul>-.25&&!roule?.25:0);
  g.save();g.translate(W/2,58);g.scale(s,s);g.fillStyle="#0b2a4add";g.strokeStyle=roule?"#fff":"#ffd04a";g.lineWidth=5;g.beginPath();g.roundRect(-42,-42,84,84,20);g.fill();g.stroke();
  g.fillStyle="#fff";g.font="46px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(roule?NOM[l[(temps*14|0)%l.length]]:NOM[c.obj],0,3);g.restore();g.textBaseline="alphabetic";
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
  fx=fx.filter(function(e){e.x+=e.vx*dt;e.y+=e.vy*dt;return(e.vie-=dt)>0});
  C.forEach(function(c){c.flash-=dt;c.roul-=dt;if(c.turbo>0)part("rond",c.x-Math.sin(c.a)*4,c.y+Math.cos(c.a)*4,.9,Math.random()<.5?"#ffb347":"#dfeeff",.35,4)});
  objets.forEach(function(o){if(o.t!=="huile")part("rond",o.x,o.y,.9,o.t==="guide"?"#ff8d8a":"#e8f4ff",.4,3)});
  pingouins.forEach(function(p){var q=cote(p.i,Math.sin(temps*.9+p.f)*12);p.x=q[0];p.y=q[1];C.forEach(function(c){if(!c.fini&&c.toupie<=0&&pres(q,c.x,c.y,2.8))toucher(c)})});
  C.forEach(function(c){
   c.toupie-=dt;c.bouclier-=dt;var b=c.o.k[4]||0,neuf=b&&!c.appui;c.appui=b;
   if(c.fini)return;
   if(neuf&&c.obj&&c.roul<=0&&c.toupie<=0){var o=c.obj,sx=Math.sin(c.a),sy=-Math.cos(c.a);donner(c,null);part("onde",c.x,c.y,9,o==="bouclier"?"#7fd4ff":"#ffd04a",.4);
    if(o==="boost")c.turbo=1.2;else if(o==="turbo")c.turbo=3;else if(o==="bouclier")c.bouclier=9;
    else if(o==="huile")objets.push({t:o,x:c.x-sx*6,y:c.y-sy*6,vie:25});
    else objets.push({t:o,x:c.x+sx*5,y:c.y+sy*5,vx:sx*130,vy:sy*130,vie:o==="guide"?8:2,de:c,i:c.idx,cible:rang[rang.indexOf(c)-1]})}
   cubes.forEach(function(q){if(q.r<=0&&pres(q.p,c.x,c.y,3)){q.r=4;eclat(q.p[0],q.p[1],["#fff","#7fdcff"],16);
    if(!c.obj){var n=C.length>1?rang.indexOf(c)/(C.length-1):.5,l=LOTS[Math.round(n*2)];c.roul=.9;donner(c,l[Math.random()*l.length|0])}}});
  });
  cubes.forEach(function(q){q.r-=dt});
  objets=objets.filter(function(o){
   o.vie-=dt;o.ox=o.x;o.oy=o.y;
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
