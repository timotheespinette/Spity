/* F1 et phoque repris des dessins Java (mêmes unités, nez en haut) */
(function(){
function f(g,d,c){g.fillStyle=c;g.fill(new Path2D(d))}
function l(g,d,c,w){g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.stroke(new Path2D(d))}
function o(g,x,y,a,b,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}
function r(g,x,y,w,h,c,k){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,k||2);g.fill()}
var N="#1c1e24",S="rgba(0,0,0,.3)",B="rgba(255,255,255,.3)";
window.BQ_DESSINS={
f1:function(g,c,st,t,ou,v){
 if(ou>.5&&v>200)[-24,24,-40,40].forEach(function(x,i){var y=70+(t/3+i*37)%90;l(g,"M"+x+" "+y+"v35","rgba(160,255,200,.7)",2)});
 f(g,"M-11 -30L-27 -24V22C-27 34 -22 40 -18 48L-16 72H16L18 48C22 40 27 34 27 22V-24L11 -30Z","#121317");
 l(g,"M-6 -66L-34 -58L-9 -46M6 -66L34 -58L9 -46M-11 46L-33 60L-6 67M11 46L33 60L6 67","#262930",2.4);
 [[-34,-58,14,26,st*.56],[34,-58,14,26,st*.56],[-33,60,18,28,0],[33,60,18,28,0]].forEach(function(w){g.save();g.translate(w[0],w[1]);g.rotate(w[4]);r(g,-w[2]/2,-w[3]/2,w[2],w[3],"#18191d",5);r(g,-w[2]/2+1,-w[3]/2+3,1.5,w[3]-6,"#dc2d2d");r(g,w[2]/2-2.5,-w[3]/2+3,1.5,w[3]-6,"#dc2d2d");g.restore()});
 f(g,"M0 -98Q-20 -97 -41 -86V-76Q-20 -82 0 -83Q20 -82 41 -76V-86Q20 -97 0 -98Z",N);
 f(g,"M-40 -83Q-20 -91 -4 -91V-85Q-20 -84 -40 -77ZM40 -83Q20 -91 4 -91V-85Q20 -84 40 -77Z",c);
 r(g,-42,-88,4,13,c);r(g,38,-88,4,13,c);
 r(g,-22,76,45,6,N);r(g,-22,83+7*ou,45,11-7*ou,c);if(ou>.1){r(g,-22,82+7*ou,45,2,"#fff");o(g,0,81,3,3,"#34eb78")}r(g,-25,74,4,21,c);r(g,21,74,4,21,c);
 var p="M-10 -28C-18 -28 -25 -24 -25 -14C-25 4 -24 20 -18 36C-14 46 -10 52 -7 58V-28ZM10 -28C18 -28 25 -24 25 -14C25 4 24 20 18 36C14 46 10 52 7 58V-28Z";
 f(g,p,c);l(g,p,S,1.5);l(g,"M-16 -21C-21 -10 -20 12 -13 38M16 -21C21 -10 20 12 13 38",B,2);
 var ch="M-3 -96Q0 -100 3 -96L6 -62C9 -44 12 -32 12 -16V16C11 36 7 54 4 68H-4C-7 54 -11 36 -12 16V-16C-12 -32 -9 -44 -6 -62Z";
 f(g,ch,c);l(g,ch,S,1.2);l(g,"M0 -84V-28M0 22V64",B,1.4);
 r(g,-7.5,-16,15,26,"#121317",7);o(g,0,2,5.2,5.7,"#f2f4f8");r(g,-4.4,-3,9,4,"#121a2a");
 l(g,"M-8 3C-9 -9 -6 -17 0 -17C6 -17 9 -9 8 3M0 -17V-25","#3a3e48",2.8);
},
phoque:function(g,c,st,t,ou,v){
 var q=Math.sin(t/(v>150?70:160))*(v>5?5:1.5),h=st*11,z=-st*9;
 if(v>60&&Math.abs(st)>.25)for(var i=0;i<7;i++){var a=(t/260+i/7)%1;o(g,-Math.sign(st)*(30+a*40)+(i%3)*5,-10+a*100+i*5,3+a*9,3+a*9,"rgba(225,248,255,"+(.8*(1-a))+")")}
 [-1,1].forEach(function(s){g.save();g.translate(s*24,-34);g.scale(s,1);g.rotate(.3-s*st*.9+Math.sin(t/110)*.12*(v>5));var n="M-4 -7C10 -10 24 -6 30 4C32 10 25 15 18 14C10 12 2 10 -4 9Z";f(g,n,c);f(g,n,S);g.restore()});
 g.save();g.translate(q+z,54-9*ou);g.rotate(q/35+st*.45);g.scale(1+.55*ou,1-.1*ou);var k="M-9 -2C-12 12 -25 26 -24 41C-17 44 -8 36 -2 24Q0 20 2 24C8 36 17 44 24 41C25 26 12 12 9 -2Z";f(g,k,c);l(g,k,S,2);l(g,"M-5 10L-17 34M5 10L17 34",S,1.2);if(ou>.2)l(g,"M-22 39L-11 36M22 39L11 36","#d2ffe4",3);g.restore();
 var b="M"+h+" -90C"+(h-22)+" -86 "+(h-23)+" -62 "+(h-21)+" -54C-34 -34 -36 -8 -28 18C-22 38 "+(z-10)+" 46 "+(z-10)+" 60H"+(z+10)+"C"+(z+10)+" 46 22 38 28 18C36 -8 34 -34 "+(h+21)+" -54C"+(h+23)+" -62 "+(h+22)+" -86 "+h+" -90Z";
 f(g,b,c);l(g,b,S,2);o(g,0,4,18,42,"rgba(255,255,255,.2)");
 [[-10,-34,5,6],[11,-24,6,4],[-6,-10,6,7],[13,4,5,6],[-13,12,5,5],[4,22,5,6],[-7,34,4,5]].forEach(function(a){o(g,a[0],a[1],a[2],a[3],"rgba(0,0,0,.18)")});
 g.save();g.translate(h,0);o(g,0,-80,12,9,"rgba(255,255,255,.6)");o(g,0,-85,5,3,N);
 [-1,1].forEach(function(s){o(g,s*11,-70,4.5,5,N);o(g,s*11-1,-72,1.6,1.6,"#fff");l(g,"M"+s*7+" -82L"+s*25+" -86M"+s*7+" -79L"+s*27+" -78M"+s*7+" -76L"+s*24+" -68","#fff",1)});g.restore();
}};
})();
