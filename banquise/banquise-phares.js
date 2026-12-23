/* Circuits phares : tracés par points, raccourcis (ponts de glace) et dangers */
(function(){
function pts(s){return s.split(" ").map(function(p){return p.split(",").map(Number)})}
BQ_CIRCUITS.unshift(
 {nom:"Le Léviathan",couleur:"#082f4d",rot:0,image:"",type:"orque",trace:[],
  points:pts("0,0 0,-150 30,-230 110,-250 180,-200 170,-120 110,-80 120,0 200,30 290,-20 300,-130 290,-240 360,-300 440,-240 430,-120 440,0 420,110 330,150 240,110 150,160 60,200 0,140 0,70"),
  raccourcis:[[.224,.348,.55]],dangers:[.17,.46,.68,.88],plaques:[.04,.55],glisse:[.33,.78]},
 {nom:"Le Pic de Glace",couleur:"#123a63",rot:0,image:"",type:"pic",trace:[],
  points:pts("0,0 0,-120 -40,-200 -130,-210 -170,-140 -110,-90 -120,-20 -210,-30 -290,-100 -300,-220 -230,-310 -100,-320 -60,-400 -150,-450 -290,-430 -390,-340 -400,-180 -390,-20 -330,80 -240,70 -170,130 -90,200 0,140 0,70"),
  raccourcis:[[.131,.318],[.357,.575]],dangers:[.12,.3,.5,.62,.84],plaques:[.37,.72],glisse:[.22,.57]});

var T,C,ponts,dangers,t=0;
function oval(g,x,y,a,b,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}
var init=BQP.init,sol=BQP.sol,maj=BQP.maj,mur=BQP.mur,objets=BQP.objets;
BQP.init=function(piste,voitures,opt,envoyer){
 init(piste,voitures,opt,envoyer);T=piste;C=voitures;var P=T.P,N=P.length;
 ponts=(T.c.raccourcis||[]).map(function(r){var i=r[0]*N|0,j=r[1]*N|0,a=P[i],b=P[j],k=r[2]||0;
  function u(x,y){var l=Math.hypot(x,y);return[x/l,y/l]}
  var q=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(k){var d=u(P[(i+2)%N][0]-a[0],P[(i+2)%N][1]-a[1]),h=u(b[0]-a[0],b[1]-a[1]),w=u(d[0]+h[0],d[1]+h[1]),D=Math.hypot(b[0]-a[0],b[1]-a[1]);q=[a[0]+w[0]*D*k,a[1]+w[1]*D*k]}
  var B=[],L=[0];for(var n=0;n<=24;n++){var v=n/24;B.push([0,1].map(function(m){return(1-v)*(1-v)*a[m]+2*v*(1-v)*q[m]+v*v*b[m]}));if(n)L.push(L[n-1]+Math.hypot(B[n][0]-B[n-1][0],B[n][1]-B[n-1][1]))}
  return{i:i,j:j,B:B,L:L,l:L[24],large:k?3.6:4.2}});
 dangers=(T.c.dangers||[]).map(function(f,k){return{p:P[f*N|0],phase:k*1.9}});
 C.forEach(function(c){c.rc=null});
};
/* position d'une voiture par rapport à un pont : distance parcourue, écart, direction */
function situer(p,x,y){var m={d:1e9};for(var n=0;n<24;n++){var a=p.B[n],b=p.B[n+1],l=p.L[n+1]-p.L[n],ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,
  t=(x-a[0])*ux+(y-a[1])*uy,v=Math.max(0,Math.min(l,t)),d=Math.hypot(x-a[0]-ux*v,y-a[1]-uy*v);
  if(d<m.d)m={d:d,l:p.L[n]+(n===0||n===23?t:v),ux:ux,uy:uy}}return m}
BQP.mur=function(c,dt){
 var sx=Math.sin(c.a),sy=-Math.cos(c.a);
 if(!c.rc)ponts.forEach(function(p){var m=situer(p,c.x,c.y);
  if(m.l>3&&m.l<22&&m.d<4&&sx*m.ux+sy*m.uy>.88){c.rc=p;c.rcProg=c.prog;c.rcIdx=c.idx}});
 var p=c.rc;if(!p)return mur(c,dt);
 var m=situer(p,c.x,c.y),N=T.P.length;
 c.prog=c.rcProg;c.idx=c.rcIdx;
 if(m.l>p.l-6){c.prog+=(p.j-c.rcIdx+N)%N;c.idx=p.j;c.rc=null;BQ.annonce(c.j.name+" a osé le raccourci !")}
 else if(m.l<0)c.rc=null;
 else if(m.d>p.large){ /* tombé à l'eau : retour à l'entrée */
  c.x=p.B[0][0];c.y=p.B[0][1];c.v=0;c.toupie=1.2;c.flash=.5;c.rc=null;BQ.annonce("PLOUF ! "+c.j.name+" est à l'eau")}
};
BQP.maj=function(dt,rang){
 maj(dt,rang);t+=dt;
 var dernier=C.some(function(c){return !c.fini&&c.tour>0&&BQ.dernier(c)});
 dangers.forEach(function(d){
  var avant=d.k||0;d.k=(t*(dernier?1.6:1)+d.phase)%6;
  if(avant<4.6&&d.k>=4.6)C.forEach(function(c){if(!c.fini&&!c.rc&&Math.hypot(c.x-d.p[0],c.y-d.p[1])<8){
   if(c.bouclier>0)c.bouclier=0;else{c.toupie=1.3;c.v*=.3;c.flash=.5}}});
 });
};
BQP.sol=function(g,c){
 sol(g,c);
 /* le monument au centre : orque géante ou pic de glace */
 var xs=0,ys=0,P=T.P;if(!T.c.type)return;P.forEach(function(p){xs+=p[0];ys+=p[1]});
 g.save();g.translate(xs/P.length,ys/P.length);
 if(T.c.type==="pic"){[[46,"#eef9ff"],[36,"#bfe6f7"],[25,"#8fd0ee"],[15,"#d9f4ff"],[6,"#fff"]].forEach(function(r,n){g.fillStyle=r[1];g.beginPath();for(var i=0;i<14;i++){var a=i*.449+n*.3,d=r[0]*(i%2?.72:1);g.lineTo(Math.cos(a)*d,Math.sin(a)*d)}g.fill()});
  for(var i=0;i<14;i++){var a=(t/5+i/14)%1;oval(g,Math.sin(i*5+t)*12+(i%7-3)*12,-45+a*90,1.2,1.2,"rgba(255,255,255,"+(1-a)+")")}}
 else{g.rotate(Math.sin(t*.4)*.25);oval(g,0,0,40,40,"#0d4a6e");oval(g,0,0,13,34,"#0e1621");oval(g,-6,-19,3,6,"#fff");oval(g,6,-19,3,6,"#fff");oval(g,-17,0,11,4,"#0e1621");oval(g,17,0,11,4,"#0e1621");oval(g,-8,36,9,4,"#0e1621");oval(g,8,36,9,4,"#0e1621")}
 g.restore();
 ponts.forEach(function(p){
  function trait(w,col,d){g.strokeStyle=col;g.lineWidth=w;g.lineCap="butt";g.setLineDash(d||[]);g.beginPath();p.B.forEach(function(q,n){g[n?"lineTo":"moveTo"](q[0],q[1])});g.stroke();g.setLineDash([])}
  trait(p.large*2+2,"#ffd23d",[3,3]);trait(p.large*2,"#bdefff");trait(.5,"#fff",[2,5]);
  bonhomme(g,p);
 });
};
/* bonhomme de neige à la sortie, avec un panneau dans le sens de la course */
function bonhomme(g,p){
 var P=T.P,N=P.length,a=P[p.j],b=P[(p.j+3)%N],ang=Math.atan2(b[1]-a[1],b[0]-a[0]),nx=-Math.sin(ang),ny=Math.cos(ang);
 if((p.B[0][0]-a[0])*nx+(p.B[0][1]-a[1])*ny>0){nx=-nx;ny=-ny}
 g.save();g.translate(a[0]+nx*16,a[1]+ny*16);
 oval(g,0,0,4,4,"#fff");oval(g,0,-4.2,2.8,2.8,"#fff");oval(g,-1,-4.8,.45,.45,"#17202e");oval(g,1,-4.8,.45,.45,"#17202e");oval(g,0,-3.9,.5,1.1,"#ff8a1f");
 g.fillStyle="#e0483c";g.fillRect(-2.8,-2.4,5.6,1.1);g.fillStyle="#17202e";g.fillRect(-2.5,-7.2,5,.8);g.fillRect(-1.6,-9.4,3.2,2.4);
 g.translate(9,0);g.fillStyle="#7a4a22";g.fillRect(-.6,0,1.2,6);g.rotate(ang);
 g.fillStyle="#ffd23d";g.strokeStyle="#17202e";g.lineWidth=.5;g.beginPath();[[-6,-3],[2,-3],[2,-5],[8,0],[2,5],[2,3],[-6,3]].forEach(function(q,n){g[n?"lineTo":"moveTo"](q[0],q[1])});g.closePath();g.fill();g.stroke();
 g.restore();
}
BQP.objets=function(g){
 dangers.forEach(function(d){var x=d.p[0],y=d.p[1],k=d.k||0,orque=T.c.type==="orque";
  if(k>3&&k<4.6){var a=(k-3)/1.6;oval(g,x,y,8*a,8*a,"rgba(0,0,0,.45)");g.strokeStyle=Math.sin(t*18)>0?"#ff2d2d":"#ffd23d";g.lineWidth=.6;g.beginPath();g.arc(x,y,8,0,7);g.stroke()}
  if(k>=4.6&&k<5.4){var b=(k-4.6)/.8,s=1+Math.sin(b*3.14)*.4;g.strokeStyle=orque?"#dff6ff":"#8fdcff";g.lineWidth=2*(1-b);g.beginPath();g.arc(x,y,8+b*9,0,7);g.stroke();
   g.save();g.translate(x,y);g.scale(s,s);g.rotate(d.phase);if(orque){oval(g,0,0,4,9,"#0e1621");oval(g,-2,-5,1,2,"#fff");oval(g,2,-5,1,2,"#fff")}else{g.fillStyle="#9fe4ff";g.beginPath();for(var i=0;i<12;i++){var a=i*.524,r=i%2?3.5:8;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();oval(g,0,0,3.5,3.5,"#eefbff")}g.restore()}
 });
 objets(g);
};
})();
