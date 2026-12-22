/* Icônes épaisses et animations */
(function(){
function svg(c){return '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">'+c+'</svg>'}
function p(d){return svg('<path d="'+d+'"/>')}
var annonce={txt:"",fin:0};
window.BQ={
 ICONES:{
  "←":svg('<path fill="none" d="M20 12H5M11 5L4 12L11 19"/>'),
  "✕":p("M6 6L18 18M18 6L6 18"),
  "⚙":svg('<g fill="none"><circle cx="12" cy="12" r="6" stroke-width="5"/><circle cx="12" cy="12" r="9.5" stroke-linecap="butt" stroke-dasharray="3.73 3.73"/></g>'),
  "◀":p("M15 6L7 12L15 18Z"),"▶":p("M9 6L17 12L9 18Z"),
  "▲":p("M6 15L12 7L18 15Z"),"▼":p("M6 9L12 17L18 9Z")
 },
 apercuPiste:function(parent,T){
  var c=document.createElement("canvas"),g=c.getContext("2d");c.width=600;c.height=340;
  var z=Math.min(540/T.w,290/T.h);
  g.translate((600-T.w*z)/2-T.x*z,(340-T.h*z)/2-T.y*z);g.scale(z,z);g.lineJoin="round";
  [[18,"#0b2a4a"],[10,"#fff"]].forEach(function(l){g.lineWidth=l[0]/z;g.strokeStyle=l[1];g.stroke(T.path)});
  g.fillStyle="#ff8a1f";g.beginPath();g.arc(0,0,11/z,0,7);g.fill();
  parent.appendChild(c);
 },
 puces:function(parent,J,etat){
  var d=document.createElement("div");d.className="bqj";
  J.forEach(function(j){var o=etat(j.id),e=document.createElement("span");e.textContent=j.name+(o.pret?" ✓":" …");e.style.background=o.col;if(o.pret)e.className="ok";d.appendChild(e)});
  parent.appendChild(d);
 },
 confettis:function(parent){
  var c=document.createElement("canvas"),g=c.getContext("2d"),W=c.width=innerWidth,H=c.height=innerHeight,debut=performance.now();
  c.className="bqfx";parent.appendChild(c);
  var cols=["#ff8a1f","#ffd04a","#9fe4ff","#b58cff","#fff","#27d17f"],P=[];
  for(var i=0;i<180;i++){var cote=i%2;P.push({x:cote*W,y:H*.8,vx:(cote?-1:1)*(2+Math.random()*9),vy:-8-Math.random()*13,a:Math.random()*7,c:cols[i%6]})}
  (function image(t){
   if(!c.isConnected)return;if(t-debut>5000){c.remove();return}
   g.clearRect(0,0,W,H);
   P.forEach(function(q){q.vy+=.28;q.vx*=.985;q.vy*=.985;q.x+=q.vx;q.y+=q.vy;q.a+=.15;
    g.save();g.translate(q.x,q.y);g.rotate(q.a);g.fillStyle=q.c;g.fillRect(-6,-3*Math.sin(q.a*2),12,6*Math.sin(q.a*2));g.restore()});
   requestAnimationFrame(image);
  })(debut);
 },
 annonce:function(txt){annonce={txt:txt,fin:performance.now()+2200}},
 /* dessiné par-dessus la course : feux de départ et bandeau */
 dessus:function(g,now,depart){
  g.textAlign="center";g.textBaseline="middle";
  if(now<depart+700){
   var reste=depart-now,n=reste>0?Math.min(5,Math.floor((4000-reste)/600)+1):0;
   g.fillStyle="#10141cee";g.beginPath();g.roundRect(360,60,480,110,30);g.fill();
   for(var i=0;i<5;i++){g.fillStyle=reste<=0?"#27d17f":i<n?"#ff2d2d":"#3a3f4a";g.beginPath();g.arc(420+i*90,115,34,0,7);g.fill()}
   if(reste<=0){g.fillStyle="#fff";g.font="900 150px sans-serif";g.fillText("GO !",600,330)}
  }
  var r=annonce.fin-now;
  if(r>0){var x=600+Math.pow(Math.max(0,r-1900)/300,2)*900;
   g.fillStyle="#7a4fd0ee";g.fillRect(x-330,190,660,70);g.fillStyle="#fff";g.font="900 34px sans-serif";g.fillText(annonce.txt,x,226)}
  g.textBaseline="alphabetic";
 }
};
})();
