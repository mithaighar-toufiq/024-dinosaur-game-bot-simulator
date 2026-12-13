(function(){"use strict";
var KEY="tousi024-dino",W=900,H=300,GROUND=252;
var cv=document.getElementById("game"),ctx=cv.getContext?cv.getContext("2d"):null;
var $=function(id){return document.getElementById(id)};
var saved={high:0,botBest:0};
try{var r=JSON.parse(localStorage.getItem(KEY)||"null");if(r&&typeof r.high==="number")saved=r}catch(e){}
var s;
function fresh(){return{running:false,paused:false,over:false,score:0,speed:6,frame:0,cleared:0,runs:s?s.runs:0,crashes:s?s.crashes:0,
 bot:s?s.bot:false,react:s?s.react:95,botJumps:s?s.botJumps:0,
 dino:{x:70,y:GROUND-46,w:42,h:46,vy:0,duck:false},obs:[],nextIn:70}}
s=fresh();
function msg(t){$("msg").textContent=t||""}
function save(){try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}}
function start(){var keep={runs:s.runs+1,crashes:s.crashes,bot:s.bot,react:s.react,botJumps:s.botJumps};
 s=fresh();Object.assign(s,keep);s.running=true;msg(s.bot?"Bot simulation running…":"Run! Space to jump.");render()}
function jump(byBot){if(!s.running||s.paused||s.over)return false;var d=s.dino;
 if(d.vy!==0||d.y<GROUND-d.h-1)return false;d.vy=-14.5;d.duck=false;if(byBot)s.botJumps++;return true}
function duck(on){var d=s.dino;d.duck=!!on;if(on&&d.y<GROUND-d.h)d.vy=Math.max(d.vy,13)}
function spawn(){var bird=s.score>250&&Math.random()<0.3;
 s.obs.push(bird?{x:W+20,y:GROUND-78,w:44,h:24,type:"bird",passed:false}:{x:W+20,y:GROUND-(34+Math.random()*26),w:22,h:0,type:"cactus",passed:false});
 var o=s.obs[s.obs.length-1];if(o.type==="cactus")o.h=GROUND-o.y;
 s.nextIn=Math.max(48,95-s.speed*3)+Math.random()*55}
function crash(){s.over=true;s.running=false;s.crashes++;
 var sc=Math.floor(s.score);if(sc>saved.high)saved.high=sc;if(s.bot&&sc>saved.botBest)saved.botBest=sc;save();
 msg("Crash! Score "+sc+". Press Start to run again.");render()}
function step(){if(!s.running||s.paused||s.over)return;
 s.frame++;s.score+=0.22*(s.speed/6);s.speed=Math.min(14,6+s.score/220);
 var d=s.dino;
 if(s.bot){var near=null;for(var i=0;i<s.obs.length;i++){var o=s.obs[i];if(o.x+o.w>d.x&&(!near||o.x<near.x))near=o}
  if(near&&near.type==="cactus"&&(near.x-(d.x+d.w))<=s.react&&(near.x-(d.x+d.w))>0)jump(true);
  if(near&&near.type==="bird"&&(near.x-(d.x+d.w))<130)duck(true);else if(d.y>=GROUND-d.h-1)duck(false)}
 d.vy+=0.85;d.y+=d.vy;var floor=GROUND-(d.duck?28:46);d.h=d.duck?28:46;
 if(d.y>=floor){d.y=floor;d.vy=0}
 if(--s.nextIn<=0)spawn();
 for(var j=s.obs.length-1;j>=0;j--){var ob=s.obs[j];ob.x-=s.speed;
  if(!ob.passed&&ob.x+ob.w<d.x){ob.passed=true;s.cleared++}
  if(ob.x+ob.w<0){s.obs.splice(j,1);continue}
  var pad=6;
  if(d.x+pad<ob.x+ob.w-pad&&d.x+d.w-pad>ob.x+pad&&d.y+pad<ob.y+ob.h&&d.y+d.h>ob.y+pad){crash();return}}
 render()}
function draw(){if(!ctx)return;ctx.clearRect(0,0,W,H);
 ctx.fillStyle="#f6c453";ctx.beginPath();ctx.arc(810,52,30,0,7);ctx.fill();
 ctx.strokeStyle="#4a2f16";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,GROUND);ctx.lineTo(W,GROUND);ctx.stroke();
 ctx.fillStyle="#c9a35f";for(var i=0;i<18;i++){var x=(i*57-(s.frame*s.speed)%57);ctx.fillRect(x,GROUND+12+(i%3)*10,22,3)}
 var d=s.dino;ctx.fillStyle=s.bot?"#1e7a6e":"#4a2f16";
 if(d.duck){ctx.fillRect(d.x,d.y+8,54,20);ctx.fillRect(d.x+42,d.y,20,16)}
 else{ctx.fillRect(d.x,d.y+12,34,26);ctx.fillRect(d.x+24,d.y,22,20);ctx.fillRect(d.x+6,d.y+36,9,10);ctx.fillRect(d.x+24,d.y+36,9,10);ctx.fillRect(d.x-14,d.y+16,16,8)}
 ctx.fillStyle="#fff7e8";ctx.fillRect(d.x+(d.duck?52:38),d.y+5,4,4);
 s.obs.forEach(function(o){if(o.type==="cactus"){ctx.fillStyle="#2e7d32";ctx.fillRect(o.x+7,o.y,9,o.h);ctx.fillRect(o.x,o.y+12,7,16);ctx.fillRect(o.x+16,o.y+8,7,18)}
  else{ctx.fillStyle="#7a3b1e";ctx.fillRect(o.x,o.y+8,38,12);var flap=(s.frame%16<8)?-10:8;ctx.beginPath();ctx.moveTo(o.x+12,o.y+10);ctx.lineTo(o.x+26,o.y+flap);ctx.lineTo(o.x+34,o.y+10);ctx.fill()}});
 if(!s.running){ctx.fillStyle="#4a2f16";ctx.font="bold 30px Courier New";ctx.textAlign="center";
  ctx.fillText(s.over?"GAME OVER":"PRESS START",W/2,110);ctx.textAlign="left"}}
function render(){$("score").textContent=Math.floor(s.score);$("high").textContent=saved.high;
 $("speed").textContent=(s.speed/6).toFixed(1)+"x";$("cleared").textContent=s.cleared;
 $("botJumps").textContent=s.botJumps;$("botBest").textContent=saved.botBest;
 $("runs").textContent=s.runs;$("crashes").textContent=s.crashes;
 $("reactVal").textContent=s.react;$("botState").textContent=s.bot?"Bot: ON (simulation)":"Bot: off — you are playing";
 $("botBtn").textContent=s.bot?"Disable bot simulation":"Enable bot simulation";
 $("pauseBtn").textContent=s.paused?"Resume":"Pause";draw()}
$("startBtn").onclick=start;
$("jumpBtn").onclick=function(){if(!s.running&&!s.over){start()}else jump(false)};
$("duckBtn").onclick=function(){duck(true);setTimeout(function(){duck(false)},350)};
$("pauseBtn").onclick=function(){if(!s.running){msg("Nothing to pause — press Start first.");return}s.paused=!s.paused;msg(s.paused?"Paused.":"Resumed.");render()};
$("resetBtn").onclick=function(){var bot=s.bot,react=s.react;s=fresh();s.bot=bot;s.react=react;saved={high:0,botBest:0};save();msg("Reset. High scores cleared.");render()};
$("botBtn").onclick=function(){s.bot=!s.bot;msg(s.bot?"Bot simulation enabled — press Start and watch it play.":"Bot off. Manual control.");render()};
$("react").oninput=function(){var v=parseInt(this.value,10);
 if(isNaN(v)||v<40||v>320){msg("Reaction distance must be 40–320px.");this.value=s.react;return}s.react=v;msg("");render()};
cv.addEventListener("pointerdown",function(){if(!s.running)start();else jump(false)});
document.addEventListener("keydown",function(e){
 if(e.code==="Space"||e.code==="ArrowUp"){e.preventDefault();if(!s.running)start();else jump(false)}
 else if(e.code==="ArrowDown"){e.preventDefault();duck(true)}
 else if(e.code==="KeyP")$("pauseBtn").click()});
document.addEventListener("keyup",function(e){if(e.code==="ArrowDown")duck(false)});
setInterval(step,16);render();
window.APP={state:function(){return s},start:start,jump:jump,step:step,saved:function(){return saved}};
})();
