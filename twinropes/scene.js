// The moving scene at the top: the game's own sprites, a climber that jumps across for coins. No sound, no tracking.
(()=>{
const cv=document.getElementById('scene'),g=cv.getContext('2d'),im=new Image(),still=matchMedia('(prefers-reduced-motion: reduce)');
const S={wall:0,far:208,climb:[416,16,26],jump:[432,16,21],coin:448,rope:[504,7,8]};
let W,H,k,t=0,last=0,seen=true;
function size(){const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;k=Math.max(1,Math.round(Math.max(r.width<600?2:3,r.height/240)*d));W=cv.width=Math.ceil(r.width*d/k);H=cv.height=Math.ceil(r.height*d/k)}
const put=(sx,w,h,x,y,flip)=>{x=Math.round(x);y=Math.round(y);if(flip){g.save();g.translate(x+w,y);g.scale(-1,1);g.drawImage(im,sx,0,w,h,0,0,w,h);g.restore()}else g.drawImage(im,sx,0,w,h,x,y,w,h)};
const wrap=(a,n)=>((a%n)+n)%n;
function column(sx,x,step,speed,shift){const o=t*speed,n=Math.floor(-o/step)-2;for(let i=n;i<n+H/step+5;i++)put(sx+wrap(i*7+shift,4)*52,52,52,x+wrap(i*5+shift,3)*3,i*step+o)}
const BEAT=1.7,HOP=.34,SPEED=46;
function draw(){
  const sky=['#1f8f86','#3aa394','#6db79b','#a5c79b','#dcd598','#f3cf84'];for(let i=0;i<6;i++){g.fillStyle=sky[i];g.fillRect(0,Math.floor(H*i/6),W,Math.ceil(H/6)+1)}
  g.fillStyle='#fff0bd';for(let y=-13;y<=13;y++){const w=Math.floor(Math.sqrt(182-y*y));g.fillRect(Math.round(W/2+38-w),Math.round(H*.56+y),w*2,1)}
  const half=Math.min(W/2-20,78),mid=W/2;
  for(let j=0;mid-half-26-j*34>-60;j++){column(S.far,mid-half-30-j*34,30,14,j);column(S.far,mid+half-22+j*34,30,14,j+2)}
  for(let j=0;mid-half-52-j*36>-60;j++){column(S.wall,mid-half-52-j*36,30,SPEED,j+1);column(S.wall,mid+half+j*36,30,SPEED,j+3)}
  const L=mid-23,R=mid+23;for(const x of [L,R])for(let y=-8;y<H+8;y+=8)put(S.rope[0],7,8,x-3,y+wrap(t*SPEED,8));
  const n=Math.floor(t/BEAT),u=t/BEAT-n,y=Math.round(H*.66),from=n%2?R:L,to=n%2?L:R,hop=Math.min(1,u*BEAT/HOP);
  for(let i=0;i<4;i++){const at=(n+i+1)*BEAT-.55,side=(n+i)%2?L:R;for(let c=0;c<3;c++){const cy=y+4-(at+c*.3-t)*SPEED;if(cy<y+2&&cy>-14)put(S.coin+(Math.floor(t*8+c)%4)*14,14,14,side-7,cy)}}
  if(hop<1)put(...S.jump,from+(to-from)*hop-8,y+2-Math.sin(hop*Math.PI)*9,to<from);
  else put(...S.climb,to-8,y,Math.floor(t*6)%2)}
function frame(now){if(!seen||document.hidden||still.matches){last=0;return}const d=last?Math.min(.05,(now-last)/1000):0;last=now;t+=d;draw();requestAnimationFrame(frame)}
const go=()=>{last=0;if(!im.complete)return;if(still.matches)t=1.2;draw();requestAnimationFrame(frame)};
im.onload=()=>{size();go();
  addEventListener('resize',()=>{size();draw()});
  new IntersectionObserver(e=>{const was=seen;seen=e[0].isIntersecting;if(seen&&!was)go()}).observe(cv);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)go()});still.addEventListener('change',go)};
im.src='img/scene.png';
})();
