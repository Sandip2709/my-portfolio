const menu=document.querySelector('.menu'),links=document.querySelector('.links');
menu.addEventListener('click',()=>links.classList.toggle('open'));
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

const canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');
let w,h,particles=[];
function resize(){w=canvas.width=innerWidth;h=canvas.height=innerHeight}
function make(){particles=Array.from({length:Math.min(95,Math.floor(innerWidth/13))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.5+.35,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,a:Math.random()*.55+.15}))}
function draw(){
 ctx.clearRect(0,0,w,h);
 for(const p of particles){
   p.x+=p.vx;p.y+=p.vy;
   if(p.x<0)p.x=w;if(p.x>w)p.x=0;if(p.y<0)p.y=h;if(p.y>h)p.y=0;
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
   ctx.fillStyle=`rgba(105,228,255,${p.a})`;ctx.fill();
 }
 for(let i=0;i<particles.length;i++)for(let j=i+1;j<particles.length;j++){
   const a=particles[i],b=particles[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);
   if(d<105){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(105,180,220,${(1-d/105)*.07})`;ctx.stroke();}
 }
 requestAnimationFrame(draw);
}
addEventListener('resize',()=>{resize();make()});resize();make();draw();
