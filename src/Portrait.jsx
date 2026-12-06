import { useEffect, useRef } from "react";
import { ASCII } from "./data.js";

const ROWS = ASCII.split("\n");
const COLS = Math.max(...ROWS.map((r) => r.length));
const NROWS = ROWS.length;

// Turns the ASCII picture into a rounded 3D shape and rotates it on a canvas.
// Auto-spins slowly, pauses on mouse hover, turns with drag and with page scroll.
export default function Portrait() {
  const ref=useRef(null);
  useEffect(()=>{
    const cv=ref.current,ctx=cv.getContext("2d");
    const C=COLS,R=NROWS,INF=1e3;
    const occ=ROWS.map(r=>Array.from({length:C},(_,i)=>r[i]&&r[i]!==" "?1:0));
    const d=occ.map(r=>r.map(v=>v?INF:0));
    const at=(y,x)=>(y<0||x<0||y>=R||x>=C)?INF:d[y][x];
    for(let y=0;y<R;y++)for(let x=0;x<C;x++)if(d[y][x])d[y][x]=Math.min(d[y][x],at(y-1,x)+2,at(y,x-1)+1);
    for(let y=R-1;y>=0;y--)for(let x=C-1;x>=0;x--)if(d[y][x])d[y][x]=Math.min(d[y][x],at(y+1,x)+2,at(y,x+1)+1);
    const DM=16,ZM=22;
    const F=(y,x)=>(y<0||x<0||y>=R||x>=C||!occ[y][x])?0:ZM*Math.sqrt(Math.min(d[y][x],DM)/DM);
    const pts=[];
    for(let y=0;y<R;y++)for(let x=0;x<C;x++){
      if(!occ[y][x])continue;
      const f=F(y,x),fx=(F(y,x+1)-F(y,x-1))/2,fy=(F(y+1,x)-F(y-1,x))/4;
      for(const side of [1,-1]){
        const len=Math.hypot(fx,fy,1);
        pts.push({x:x-C/2+.5,y:(y-R/2+.5)*2,z:side*f,nx:-fx/len,nz:side/len,ch:ROWS[y][x]});
      }
    }
    const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
    let theta=0,scr=0,hover=false,drag=false,lastX=0,last=performance.now(),raf=0,color="#e9e4d6";
    const size=()=>{const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(cv.clientWidth*dpr);cv.height=Math.round(cv.width*(R*2)/C)};
    size();
    const ro=new ResizeObserver(size);ro.observe(cv);
    const down=e=>{drag=true;lastX=e.clientX;cv.setPointerCapture(e.pointerId)};
    const move=e=>{if(!drag)return;theta+=(e.clientX-lastX)*0.012;lastX=e.clientX};
    const up=()=>{drag=false};const enter=e=>{hover=e.pointerType==="mouse"};const leave=()=>{hover=false};
    cv.addEventListener("pointerdown",down);cv.addEventListener("pointermove",move);
    cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);cv.addEventListener("pointerenter",enter);cv.addEventListener("pointerleave",leave);
    const onScroll=()=>{scr=window.scrollY*0.003};onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});
    let frame=0;
    const draw=now=>{
      const dt=Math.min(.05,(now-last)/1000);last=now;
      if(!drag&&!hover&&!reduce)theta+=dt*0.18;
      if(frame++%30===0)color=getComputedStyle(cv).color;
      const u=cv.width/C,cx=cv.width/2,cy=cv.height/2,th=theta+scr,sn=Math.sin(th),cs=Math.cos(th),CAM=320;
      ctx.clearRect(0,0,cv.width,cv.height);
      ctx.font=u/0.6+"px 'DM Mono',ui-monospace,monospace";
      ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=color;
      for(const p of pts){
        const nzr=-p.nx*sn+p.nz*cs;
        if(nzr<=0.03)continue;
        const zr=-p.x*sn+p.z*cs,xr=p.x*cs+p.z*sn,k=CAM/(CAM-zr);
        ctx.globalAlpha=Math.min(1,0.12+nzr*1.05);
        ctx.fillText(p.ch,cx+xr*u*k,cy+p.y*u*k);
      }
      ctx.globalAlpha=1;
      raf=requestAnimationFrame(draw);
    };
    raf=requestAnimationFrame(draw);
    return()=>{window.removeEventListener("scroll",onScroll);cancelAnimationFrame(raf);ro.disconnect();cv.removeEventListener("pointerdown",down);cv.removeEventListener("pointermove",move);cv.removeEventListener("pointerup",up);cv.removeEventListener("pointercancel",up);cv.removeEventListener("pointerenter",enter);cv.removeEventListener("pointerleave",leave)};
  },[]);
  return (
    <figure className="portrait">
      <canvas
        ref={ref}
        className="p3d"
        role="img"
        aria-label="Rotating 3D ASCII portrait of Prino wearing a black balaclava"
        style={{ aspectRatio: COLS + " / " + NROWS * 2 }}
      />
      <figcaption className="hint">drag or scroll to turn him</figcaption>
    </figure>
  );
}
