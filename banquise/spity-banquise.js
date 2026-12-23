/* Banquise GP : messages "bq:", solo 1 à 4 joueurs */
(function(){
var CI=BQ_CIRCUITS,VE=BQ_VEHICULES,imgs={};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(p,x,c,f){var b=el("button",c);if(BQ.ICONES[x])b.innerHTML=BQ.ICONES[x];else b.textContent=x||"";b.onclick=f;p.appendChild(b);return b}
function img(s){if(!s)return null;var i=imgs[s];if(!i){i=imgs[s]=new Image();i.src=s}return i.complete&&i.naturalWidth?i:null}
function temps(s){return s?Math.floor(s/60)+":"+(s%60<10?"0":"")+(s%60).toFixed(3):"-"}

/* Véhicule centré, nez en haut, environ 2,4 x 5,6 m */
function apercu(c,id,col){var x=c.getContext("2d");x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.translate(c.width/2,c.height/2);var z=c.width/6.2;x.scale(z,z);vehicule(x,id,col,0,0,0,0)}
function vehicule(g,id,col,dir,t,ou,vit){
 var v=VE.find(function(x){return x.id===id})||VE[0];
 g.save();g.scale(.03,.03);(v.dessin||BQ_DESSINS[v.id]||BQ_DESSINS.f1)(g,col,dir,t,ou,vit);g.restore();
}

/* Circuit : points en mètres tous les 4 m environ */
function piste(c){
 var x=0,y=0,cap=0,P=[[0,0]],R=Math.PI/180;
 function av(d){x+=Math.sin(cap*R)*d;y-=Math.cos(cap*R)*d;P.push([x,y])}
 var Q=c.points;if(Q)Q.forEach(function(b,i){var n=Q.length,a=Q[(i+n-1)%n],d=Q[(i+1)%n],e=Q[(i+2)%n],m=Math.ceil(Math.hypot(d[0]-b[0],d[1]-b[1])/4);
  for(var k=1;k<=m;k++){var u=k/m;if(i===n-1&&k===m)break;P.push([0,1].map(function(j){return .5*(2*b[j]+(d[j]-a[j])*u+(2*a[j]-5*b[j]+4*d[j]-e[j])*u*u+(3*b[j]-a[j]-3*d[j]+e[j])*u*u*u)}))}});
 c.trace.forEach(function(s){var arc=s[0]!=="L",sens=s[0]==="G"?-1:1,L=arc?s[1]*R*s[2]:s[1],n=Math.ceil(L/4);
  for(var i=0;i<n;i++){if(arc)cap+=sens*s[1]/n/2;av(L/n);if(arc)cap+=sens*s[1]/n/2}});
 var n=Math.ceil(Math.hypot(x,y)/4),sx=x,sy=y;for(var i=1;i<n;i++)P.push([sx*(1-i/n),sy*(1-i/n)]);
 var a=c.rot*R,cs=Math.cos(a),sn=Math.sin(a),path=new Path2D(),xs=[],ys=[];
 P=P.map(function(p,i){var q=[p[0]*cs-p[1]*sn,p[0]*sn+p[1]*cs];path[i?"lineTo":"moveTo"](q[0],q[1]);xs.push(q[0]);ys.push(q[1]);return q});path.closePath();
 var x0=Math.min.apply(0,xs),y0=Math.min.apply(0,ys);
 return{P:P,path:path,a:a,x:x0,y:y0,w:Math.max.apply(0,xs)-x0,h:Math.max.apply(0,ys)-y0,c:c}
}

/* ---------- Hôte ---------- */
var O,root,S={},opt={tours:3,drs:true,pen:false,pouv:true,hasard:false},ci=0,etat="",reg=false,T,C,cv,g,raf,t0,depart;
function liste(){return O.joueurs().filter(function(p){return !p.offline}).slice(0,4)}
function s(id){return S[id]||(S[id]={v:"f1",col:["#e01818","#1874e0","#18b060","#f0a000"][Object.keys(S).length%4],pret:false,k:[0,0,0,0]})}
var EQ=null,manche=0,hist=[],rec=[],jeton=0;
function gens(){return EQ?[].concat.apply([],EQ.map(function(e){return e.m})):liste()}
function pilotes(){return EQ?EQ.map(function(e){return e.m[manche%e.m.length]}):liste()}
function courses(){return Math.max.apply(0,EQ.map(function(e){return e.m.length}))}
function pilote(j){return C.some(function(c){return c.j===j})}
function pourTel(j){return pilote(j)?{t:"bq:course",p:opt.pouv}:{t:"bq:attente",rec:rec}}
function noter(n,t){rec.push({n:n,t:t});rec.sort(function(a,b){return a.t-b.t});rec.length=Math.min(rec.length,6);
 if(rec[0]&&rec[0].n===n&&rec[0].t===t)BQ.annonce("Record ! "+n);
 gens().forEach(function(j){if(!pilote(j))O.envoyer(j.id,{t:"bq:attente",rec:rec})})}
function ouvrir(){etat="menu";S={};manche=0;hist=[];rec=[];jeton++;if(EQ)EQ.forEach(function(e){e.total=0;e.pts=0});menu();O.afficher("bqHote");O.tous({t:"bq:choix"})}
function menu(){
 root.innerHTML="";var w=el("div","bqw");root.appendChild(w);w.appendChild(el("h1",null,"Banquise GP"));
 btn(w,"←","bqa",function(){etat="";O.tous({t:"bq:fin"});O.jeux()}).style.left="16px";
 var ov=el("div","bqo"),p=el("div","bqp");ov.hidden=!reg;ov.appendChild(p);
 btn(w,"⚙","bqa bqg",function(){reg=true;menu()});
 function ligne(t){var r=el("div","bqr");r.appendChild(el("span",null,t));var d=el("div");r.appendChild(d);p.appendChild(r);return d}
 var d=ligne("Tours");btn(d,"−",null,function(){opt.tours=Math.max(1,opt.tours-1);menu()});d.append(" "+opt.tours+" ");btn(d,"+",null,function(){opt.tours=Math.min(20,opt.tours+1);menu()});
 [["drs","DRS bloqué pour le 1er"],["pen","Pénalités dans l'herbe"],["pouv","Pouvoirs"]].forEach(function(o){btn(ligne(o[1]),opt[o[0]]?"Oui":"Non",opt[o[0]]?"on":"",function(){opt[o[0]]=!opt[o[0]];menu()})});
 btn(p,"Fermer","btn sun",function(){reg=false;menu()});w.appendChild(ov);
 var r=el("div","bql"),m=el("div","bqm",CI[ci].nom);m.style.backgroundColor=CI[ci].couleur;if(CI[ci].image)m.style.backgroundImage="url("+CI[ci].image+")";
 function ch(d){ci=(ci+d+CI.length)%CI.length;menu()}
 btn(r,"◀","btn",function(){ch(-1)});r.appendChild(m);BQ.apercuPiste(m,piste(CI[ci]));btn(r,"▶","btn",function(){ch(1)});w.appendChild(r);
 btn(w,"🎲 Circuit au hasard : "+(opt.hasard?"Oui":"Non"),opt.hasard?"btn sun":"btn",function(){opt.hasard=!opt.hasard;menu()});
 var J=gens(),ok=J.length&&J.every(function(j){return s(j.id).pret});
 BQ.puces(w,J,s);
 var b=btn(w,"Démarrer","btn sun",lancer);b.disabled=!ok;b.style.opacity=ok?1:.5;
 if(!EQ&&O.joueurs().length>4)w.appendChild(el("div",null,"Solo : seuls les 4 premiers joueurs courent."));
}
function lancer(){
 if(opt.hasard)ci=Math.random()*CI.length|0;
 T=piste(CI[ci]);var a=T.a;
 C=pilotes().map(function(j,i){var gx=i%2?2.8:-2.8,gy=16+i*8,o=s(j.id);o.k=[0,0,0,0];
  return{j:j,o:o,x:gx*Math.cos(a)-gy*Math.sin(a),y:gx*Math.sin(a)+gy*Math.cos(a),a:a,v:0,st:0,idx:0,prog:-(gy/4|0),tour:0,debut:0,pen:0,penT:0,faute:false,best:0,total:0,drs:false,ouv:0,eq:EQ&&EQ[i]}});
 C.forEach(function(c){c.idx=(c.prog+T.P.length)%T.P.length});
 BQ.dernier=function(c){return c.tour===opt.tours-1};
 BQP.init(T,C,opt,function(id,n){O.envoyer(id,{t:"bq:pouv",n:n})});
 root.innerHTML="";cv=el("canvas","bqc");cv.width=1200;cv.height=700;root.appendChild(cv);g=cv.getContext("2d");
 btn(root,"✕","bqa",ouvrir).style.right="8px";
 etat="course";gens().forEach(function(j){O.envoyer(j.id,pourTel(j))});t0=performance.now();depart=t0+4000;raf=requestAnimationFrame(boucle);
}
function physique(c,dt,now,leader){
 var k=c.toupie>0?[0,0,0,0]:c.o.k,dir=k[1]-k[0];c.st=dir&&c.st*dir>=0?Math.max(-1,Math.min(1,c.st+dir*2.2*dt)):Math.sign(c.st)*Math.max(0,Math.abs(c.st)-5*dt);
 var r=Math.min(1,Math.abs(c.v)/350),P=T.P,N=P.length,best=1e9,bi=c.idx;
 for(var d=-12;d<=12;d++){var i=(c.idx+d+N)%N,q=(P[i][0]-c.x)**2+(P[i][1]-c.y)**2;if(q<best){best=q;bi=i}}
 var diff=bi-c.idx;if(diff>N/2)diff-=N;if(diff<-N/2)diff+=N;c.prog+=diff;c.idx=bi;
 /* coupe trop large : on reste accroché au dernier point de piste, pas de raccourci */
 var herbe=!c.rc&&Math.sqrt(best)>12,hors=!c.rc&&Math.sqrt(best)>8.5;
 var res=herbe?.35*Math.abs(c.v):0,tr=120/78400*(c.drs?.64:1)*(1+1.25*Math.abs(c.st))*c.v*c.v,f=k[2],b=k[3];
 if(f&&!b)c.v+=(c.v<0?260:(herbe?102:120)-tr-res)*dt;
 else if(b&&!f)c.v=c.v>0?Math.max(0,c.v-(260+tr+res)*dt):c.v-(55-res)*dt;
 else c.v=Math.sign(c.v)*Math.max(0,Math.abs(c.v)-(22+tr+res)*dt);
 c.v=Math.max(-60,Math.min(350,c.v));
 var ms=c.v/3.6;c.a+=ms/(3.43*(1+1.4*r))*Math.tan(c.st*(32-18*r)*Math.PI/180)*dt;
 c.x+=Math.sin(c.a)*ms*dt;c.y-=Math.cos(c.a)*ms*dt;
 if((opt.drs&&leader&&C.length>1)||b||hors||Math.abs(c.st)>=.45||c.v<=195)c.drs=false;else if(c.v>=230&&Math.abs(c.st)<=.2)c.drs=true;
 c.ouv=Math.max(0,Math.min(1,c.ouv+(c.drs?5:-9)*dt));
 c.faute=opt.pen&&hors;if(c.faute){c.pen+=dt;c.penT+=dt}
 BQP.mur(c,dt);
 if(c.prog>=(c.tour+1)*N){var t=(now-c.debut)/1000+c.pen;c.tour++;if(!c.best||t<c.best)c.best=t;c.total+=t;noter(c.j.name,t);c.debut=now;c.pen=0;if(c.tour===opt.tours-1)BQ.annonce(c.j.name+" : dernier tour !");if(c.tour>=opt.tours)c.fini=true}
}
function monde(c,w,h,z){
 g.save();g.translate(w/2,h/2);g.scale(z,z);g.translate(-c.x-Math.sin(c.a)*c.v/350*9,-c.y+Math.cos(c.a)*c.v/350*9);
 g.lineJoin=g.lineCap="round";BQP.sol(g,c);
 g.save();g.rotate(T.a);for(var i=0;i<14;i++){g.fillStyle=i%2?"#111":"#fff";g.fillRect(i-7,-1,1,1);g.fillStyle=i%2?"#fff":"#111";g.fillRect(i-7,0,1,1)}g.restore();BQP.objets(g);
 C.forEach(function(o){g.save();g.translate(o.x,o.y);g.rotate(o.a+BQP.angle(o));vehicule(g,o.o.v,o.o.col,o.st,performance.now(),o.ouv,Math.abs(o.v));g.restore();BQP.voiture(g,o)});g.restore();
}
function carte(x,y,w,h){
 g.fillStyle="#101820dd";g.fillRect(x,y,w,h);var z=Math.min((w-20)/T.w,(h-20)/T.h);
 g.save();g.translate(x+(w-T.w*z)/2-T.x*z,y+(h-T.h*z)/2-T.y*z);g.scale(z,z);g.strokeStyle="#dde";g.lineWidth=3/z;g.stroke(T.path);
 g.fillStyle="#e44";g.fillRect(-5/z,-5/z,10/z,10/z);
 C.forEach(function(c){var i=img(c.j.avatar||"salon/image/spity-poisson-face.png"),r=10/z;g.save();g.beginPath();g.arc(c.x,c.y,r,0,7);g.fillStyle=c.o.col;g.fill();g.lineWidth=3/z;g.strokeStyle=c.o.col;g.stroke();g.clip();if(i)g.drawImage(i,c.x-r,c.y-r,2*r,2*r);g.restore()});g.restore();
}
function boucle(now){
 if(etat!=="course"||!cv.isConnected)return;
 var dt=Math.min(.05,(now-t0)/1000);t0=now;
 var rang=C.slice().sort(function(a,b){return (b.fini?1:0)-(a.fini?1:0)||(a.fini?a.total-b.total:b.prog-a.prog)});
 if(now>=depart)C.forEach(function(c){if(!c.debut)c.debut=depart;if(!c.fini)physique(c,dt,now,rang[0]===c)});
 if(now>=depart)BQP.maj(dt,rang);
 var n=C.length,W=n>1?600:1200,H=n>2?350:700;
 C.forEach(function(c,i){var x=n>1?i%2*600:0,y=n>2?(i>>1)*350:0;g.save();g.beginPath();g.rect(x,y,W,H);g.clip();g.translate(x,y);
  g.fillStyle=T.c.couleur;g.fillRect(0,0,W,H);monde(c,W,H,(11-5.5*Math.min(1,Math.abs(c.v)/350))*(n>2?.7:n>1?.8:1));
  g.fillStyle="#fff";g.font="bold 26px sans-serif";g.textAlign="left";g.fillText((rang.indexOf(c)+1)+(rang[0]===c?"er ":"e ")+c.j.name+(c.eq?" ("+c.eq.nom+")":""),14,34);g.fillText("Tour "+Math.min(opt.tours,c.tour+1)+"/"+opt.tours,14,66);
  g.textAlign="right";g.fillText(Math.round(Math.abs(c.v))+" km/h"+(c.drs?" DRS":""),W-(n===1?250:14),34);
  if(c.penT){g.fillStyle="#ffb020";g.fillText("Pénalité +"+c.penT.toFixed(1)+" s",W-14,n===1?290:66)}
  g.textAlign="center";
  if(c.faute&&!c.fini){g.strokeStyle="#ff2d2d";g.lineWidth=16;g.strokeRect(8,8,W-16,H-16);g.fillStyle="#d81f1f";g.fillRect(W/2-190,H-110,380,64);g.fillStyle="#fff";g.fillText("HORS PISTE : pénalité !",W/2,H-69)}
  if(c.fini){g.fillStyle="#000a";g.fillRect(0,H/2-80,W,160);g.fillStyle="#fff";g.fillText("Arrivé ! "+temps(c.total),W/2,H/2-20);g.fillText("En attente des autres…",W/2,H/2+35)}
  g.restore();g.strokeStyle="#111";g.lineWidth=4;g.strokeRect(x,y,W,H)});
 if(n===3)carte(600,350,600,350);else if(n===1)carte(980,10,210,240);else carte(525,n===2?500:265,150,n===2?190:170);
 BQ.dessus(g,now,depart);
 if(C.every(function(c){return c.fini}))return EQ?fin(rang):podium(rang);
 raf=requestAnimationFrame(boucle);
}
function podium(rang){
 etat="podium";var bm=Math.min.apply(0,C.map(function(c){return c.best}));
 root.innerHTML="";var w=el("div","bqw");root.appendChild(w);w.appendChild(el("h2",null,"Podium"));BQ.confettis(w);
 var d=el("div","bqd");w.appendChild(d);
 [1,0,2,3].forEach(function(i){var c=rang[i];if(!c)return;var a=el("div"),v=el("canvas");v.width=v.height=220;apercu(v,c.o.v,c.o.col);
  var m=el("div","bqb",i+1);m.style.height=[24,17,11,6][i]+"vh";m.style.background=["#ffd04a","#d5dfec","#dd9a62","#8fb6cc"][i];
  a.append(v,el("div",null,c.j.name),el("div",null,temps(c.total)),el("div",null,"Pénalité +"+c.penT.toFixed(1)+" s"),el("div",null,"Meilleur "+temps(c.best)+(c.best===bm?" ★":"")),m);d.appendChild(a)});
 if(window.Scores)Scores.ajouter(rang[0].j.id,1);
 rang.forEach(function(c,i){O.envoyer(c.j.id,{t:"bq:pos",p:i+1,n:i===0?1:0})});
 var b=el("div","bql");w.appendChild(b);btn(b,"Rejouer","btn sun",ouvrir);
 btn(b,"Changer de jeu","btn",function(){etat="";O.tous({t:"bq:fin"});O.jeux()});
}
function tableau(parent,titres,lignes){
 var t=el("table","bqtab");[titres].concat(lignes).forEach(function(l,i){var r=el("tr");l.forEach(function(x){r.appendChild(el(i?"td":"th",null,x))});t.appendChild(r)});parent.appendChild(t);
}
function ecran(titre){
 root.innerHTML="";var w=el("div","bqw");root.appendChild(w);w.appendChild(el("h2",null,titre));
 var d=el("div","bqres");w.appendChild(d);return{w:w,d:d};
}
function fin(rang){
 etat="res";rang.forEach(function(c,i){c.pts=4-i;c.eq.pts+=c.pts;c.eq.total+=c.total;hist.push(c);O.envoyer(c.j.id,{t:"bq:pos",p:i+1})});
 var e=ecran("Course "+(manche+1)+"/"+courses());
 tableau(e.d,["#","Pilote","Équipe","Pénalité","Temps total","Meilleur tour"],rang.map(function(c,i){return[i+1,c.j.name,c.eq.nom,"+"+c.penT.toFixed(1)+" s",temps(c.total),temps(c.best)]}));
 var derniere=manche+1>=courses();
 if(!derniere){e.d.appendChild(el("h3",null,"Classement provisoire des équipes"));
  tableau(e.d,["#","Équipe","Points","Temps total"],EQ.slice().sort(function(a,b){return b.pts-a.pts||a.total-b.total}).map(function(q,i){return[i+1,q.nom,q.pts,temps(q.total)]}))}
 btn(e.w,derniere?"Résultats":"Course suivante","btn sun",derniere?final:function(){manche++;lancer()});
}
function final(){
 var E=EQ.slice().sort(function(a,b){return b.pts-a.pts||a.total-b.total}),bm=Math.min.apply(0,hist.map(function(c){return c.best})),mj=hist.find(function(c){return c.best===bm}).j;
 var e=ecran("Équipe gagnante : "+E[0].nom);
 tableau(e.d,["#","Équipe","Points","Temps total"],E.map(function(q,i){return[i+1,q.nom,q.pts,temps(q.total)]}));
 var D=[];hist.forEach(function(c){var x=D.find(function(y){return y.j===c.j});if(!x)D.push(x={j:c.j,n:0,p:0,t:0,b:c.best});x.n++;x.p+=c.pts;x.t+=c.total;x.b=Math.min(x.b,c.best)});
 D.sort(function(a,b){return b.p/b.n-a.p/a.n||a.t/a.n-b.t/b.n});
 tableau(e.d,["Pilote","Courses","Points","Temps total","Meilleur tour"],D.map(function(x){return[x.j.name,x.n,x.p,temps(x.t),temps(x.b)+(x.b===bm?" ★":"")]}));
 if(window.Scores){Scores.ajouter(E[0].m.map(function(j){return j.id}),1);Scores.ajouter(mj.id,1)}
 E.forEach(function(q,i){q.m.forEach(function(j){O.envoyer(j.id,{t:"bq:pos",p:i+1,n:(i===0?1:0)+(j===mj?1:0)})})});
 BQ.confettis(e.w);var b=el("div","bql");e.w.appendChild(b);btn(b,"Rejouer","btn sun",ouvrir);
 btn(b,"Changer de jeu","btn",function(){etat="";O.tous({t:"bq:fin"});O.jeux()});
}

/* ---------- Téléphone ---------- */
var Q,tr,me={v:0,col:"#e01818"},k=[0,0,0,0];
function envoi(p){Q.envoyer({t:"bq:moi",v:VE[me.v].id,col:me.col,pret:p})}
function choix(){
 tr.innerHTML="";var w=el("div","bqw"),r=el("div","bqt"),a=el("div"),b=el("div");w.appendChild(r);tr.appendChild(w);r.append(a,b);
 var c=el("canvas");c.width=c.height=300;var nom=el("h3"),h=el("div","bqv");
 function dessin(){apercu(c,VE[me.v].id,me.col);nom.textContent=VE[me.v].nom}
 function change(d){me.v=(me.v+d+VE.length)%VE.length;dessin();envoi(false);pret.textContent="Prêt"}
 btn(h,"◀","btn",function(){change(-1)});h.appendChild(c);btn(h,"▶","btn",function(){change(1)});a.append(h,nom);
 function couleur(v){me.col=v;dessin();envoi(false);pret.textContent="Prêt"}
 var s=el("div","bqs");["#e01818","#ff7a00","#ffd000","#18b060","#00b8c8","#1874e0","#7a3ff0","#ff4fa0","#222222"].forEach(function(v){btn(s,"",null,function(){couleur(v)}).style.background=v});
 b.appendChild(s);var teinte=0,clair=50;
 function curseur(min,max,val,fond,f){var r=el("input");r.type="range";r.min=min;r.max=max;r.value=val;r.className="bqh";r.style.background="linear-gradient(90deg,"+fond+")";r.oninput=function(){f(+r.value);couleur("hsl("+teinte+",85%,"+clair+"%)")};b.appendChild(r)}
 curseur(0,360,0,"red,yellow,lime,cyan,blue,magenta,red",function(v){teinte=v});
 curseur(15,85,50,"#222,#888,#fff",function(v){clair=v});
 var pret=btn(b,"Prêt","btn sun",function(){envoi(true);pret.textContent="Prêt ✓"});dessin();envoi(false);
}

var bp;
function manette(pouvoirs){
 tr.innerHTML="";var w=el("div","bqw");tr.appendChild(w);k=[0,0,0,0,0];
 var z=el("div","bqk"),g1=el("div"),g2=el("div");z.append(g1,g2);w.appendChild(z);
 bp=null;if(pouvoirs){bp=btn(w,"?");bp.style.cssText="position:absolute;z-index:2;top:8vh;width:30vh;height:30vh;border-radius:50%;border:5px solid #fff;background:#7a4fd0;font-size:12vh;touch-action:none";
  bp.onpointerdown=function(){k[4]=1;Q.envoyer({t:"bq:in",k:k})};bp.onpointerup=bp.onpointercancel=bp.onpointerleave=function(){k[4]=0;Q.envoyer({t:"bq:in",k:k})}}
 [["◀",0,g1],["▶",1,g1],["▼",3,g2],["▲",2,g2]].forEach(function(t){var b=btn(t[2],t[0]);if(t[1]>1)b.style.background=t[1]===2?"#27b86a":"#e0483c";
  function set(v){k[t[1]]=v;Q.envoyer({t:"bq:in",k:k})}
  b.onpointerdown=function(e){b.setPointerCapture(e.pointerId);set(1)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=function(){set(0)};b.oncontextmenu=function(e){e.preventDefault()}});
}

window.Banquise={
 hote:{init:function(o){O=o;root=o.root},ouvrir:function(eq){
  EQ=eq?eq.map(function(e){return{nom:e.nom,total:0,pts:0,m:e.joueurs.map(function(id){return O.joueurs().find(function(p){return p.id===id})}).filter(Boolean)}}):null;ouvrir()},
  joueurs:function(){if(etat==="menu")menu()},
  sync:function(uid,id){if(!etat)return;var j=O.joueurs().find(function(p){return p.uid===uid});
   if(etat==="course")C.forEach(function(c){if(c.j===j)S[id]=c.o});
   O.envoyer(id,etat==="course"?pourTel(j):{t:"bq:choix"});if(etat==="menu")menu()},
  recevoir:function(id,m){if(!etat)return;var o=s(id);
   if(m.t==="bq:in")o.k=m.k.map(function(v){return v?1:0});
   if(m.t==="bq:moi"){o.v=m.v;o.col=m.col;o.pret=!!m.pret;if(etat==="menu")menu()}}},
 tel:{init:function(o){Q=o;tr=o.root},recevoir:function(m){
  if(m.t==="bq:choix"){choix();Q.afficher("bqTel")}
  if(m.t==="bq:course"){manette(m.p);Q.afficher("bqTel")}
  if(m.t==="bq:attente"){tr.innerHTML="";var a=el("div","bqw");a.appendChild(el("h2",null,"Meilleurs tours"));
   if(!m.rec.length)a.appendChild(el("p",null,"Pas encore de chrono"));
   m.rec.forEach(function(r,i){a.appendChild(el("h3",null,(i+1)+". "+r.n+" : "+temps(r.t)))});tr.appendChild(a);Q.afficher("bqTel")}
  if(m.t==="bq:pouv"&&bp)bp.textContent=m.n||"?";
  if(m.t==="bq:fin")Q.afficher("wait");
  if(m.t==="bq:pos"){tr.innerHTML="";var w=el("div","bqw");w.appendChild(el("h2",null,m.p+(m.p===1?"er":"e")));if(m.n)w.appendChild(el("h3",null,"+"+m.n+" pièce"+(m.n>1?"s":"")));tr.appendChild(w);if(m.p===1)BQ.confettis(w);Q.afficher("bqTel")}}}
};
})();
