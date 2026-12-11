(function(root){
  "use strict";
  const P=root.Physics;
  const colors={teal:"#08796b",orange:"#b95519",blue:"#365dc2",violet:"#8557a6",red:"#ac3856",muted:"#576871",
    damper:"#a77620",gray:"#78898b",line:"#dce7e1",ink:"#243941"};
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt=(x,n=2)=>Number.isFinite(x)?x.toLocaleString("en-CA",{maximumFractionDigits:n}):"—";
  const fit=(canvas)=>{
    const box=canvas.getBoundingClientRect(), dpr=Math.min(2,devicePixelRatio||1);
    if(box.width<2||box.height<2)return null;
    const w=box.width,h=box.height;
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    }
    const ctx=canvas.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    return {w,h,ctx};
  };
  const svg=(name)=>{
    const paths={home:"M3 10l9-7 9 7v10h-6v-6H9v6H3z", bridge:"M3 12h5m8 0h5M8 5v14m4-14v14m4-14v14", im:"M12 3a9 9 0 1 0 9 9M21 3v6h-6M7 12h10m-5-5v10", sm:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0zm4 0h10m-5-5v10", bldc:"M13 2L4 14h7l-1 8 10-12h-7z", drive:"M3 8h18M3 16h18M8 5v6m8 2v6", lab:"M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3m-6 13h8", eq:"M20 4H4l8 8-8 8h16", source:"M5 4h10l4 4v12H5zm10 0v5h4M8 13h8m-8 4h6", search:"M15.5 15.5l4 4M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z", menu:"M4 6h16M4 12h16M4 18h16", brand:"M3 12h3l2-5 4 10 3-8 2 3h4"};
    paths.inverter="M2 4h20v16H2zM4 12h4V8h4v8h4v-4h4";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[name]||paths.source)+'"/></svg>';
  };
  const px=(v,v0,v1,x,w)=>x+(v-v0)/(v1-v0)*w;
  function extent(series,k,fallback) {
    let lo=Infinity,hi=-Infinity;
    series.forEach(s=>s.points.forEach(d=>{const v=d[k==="x"?s.x||"t":s.y];if(Number.isFinite(v)){lo=Math.min(lo,v);hi=Math.max(hi,v);}}));
    return Number.isFinite(lo)?[lo,hi]:fallback;
  }
  function chart(host,{title,xLabel,yLabel,series,cursor=null,markers=[],shades=[],caption="",wide=false,xRange=null,yRange=null,onSeek=null}){
    const c=document.createElement("article");c.className="panel chart-card"+(wide?" wide":"");
    const heading=document.createElement("div");heading.className="chart-head";
    const name=document.createElement("h3");name.textContent=title;heading.append(name);
    const chartReset=document.createElement("button");chartReset.type="button";chartReset.textContent="Reset zoom";chartReset.hidden=true;heading.append(chartReset);
    const canvas=document.createElement("canvas");canvas.className="chart-canvas";canvas.tabIndex=0;
    canvas.setAttribute("role","img");canvas.setAttribute("aria-label",title+". "+yLabel+" against "+xLabel+". Use plus and minus to zoom.");
    const legends=document.createElement("div");legends.className="legend";
    series.forEach(s=>{if(!s.name)return;const k=document.createElement("span");k.textContent=s.name;k.style.setProperty("--key",s.color);k.dataset.dashed=!!s.dash;legends.append(k);});
    const description=document.createElement("p");description.className="chart-caption";description.textContent=caption;
    const tt=document.createElement("div");tt.className="chart-tooltip";tt.hidden=true;
    c.append(heading,canvas,legends,description,tt);host.append(c);
    let [a,b]=xRange??extent(series,"x",[0,1]), [d,e]=yRange??extent(series,"y",[0,1]);
    if(a===b)b=a+1;
    if(!yRange){const pad=(e-d||1)*.1;d-=pad;e+=pad;}
    const full=[a,b];
    let area=null, pointer=null, toX, toY, fromX;
    function draw(){
      if(!canvas.isConnected)return;
      const f=fit(canvas);if(!f)return;
      const {w,h,ctx}=f;
      const x0=w<360?51:63,y0=13, gw=Math.max(5,w-x0-13), gh=Math.max(5,h-57);
      area=[x0,y0,gw,gh];
      toX=v=>px(v,a,b,x0,gw);toY=v=>px(v,d,e,y0+gh,-gh);fromX=v=>px(v,x0,x0+gw,a,b-a);
      ctx.fillStyle="#fff";ctx.fillRect(x0,y0,gw,gh);
      ctx.lineWidth=1;ctx.strokeStyle=colors.line;ctx.fillStyle=colors.muted;ctx.font="11px 'IBM Plex Mono', Consolas, monospace";
      for(let i=0;i<=4;i++){
        const xx=x0+gw*i/4, yy=y0+gh*i/4;
        ctx.beginPath();ctx.moveTo(xx,y0);ctx.lineTo(xx,y0+gh);ctx.moveTo(x0,yy);ctx.lineTo(x0+gw,yy);ctx.stroke();
        ctx.textAlign="center";ctx.fillText(fmt(a+(b-a)*i/4,b-a<.3?3:2),xx,y0+gh+15);
        ctx.textAlign="right";ctx.fillText(fmt(e-(e-d)*i/4,Math.abs(e-d)<3?3:0),x0-6,yy+4);
      }
      ctx.font="600 11px 'IBM Plex Mono', Consolas, monospace";ctx.textAlign="center";ctx.fillText(xLabel,x0+gw/2,h-6);
      ctx.save();ctx.translate(12,y0+gh/2);ctx.rotate(-Math.PI/2);ctx.fillText(yLabel,0,0);ctx.restore();
      ctx.save();ctx.beginPath();ctx.rect(x0,y0,gw,gh);ctx.clip();
      for(const shade of shades){
        if(!shade.points.length)continue;ctx.fillStyle=shade.color;
        ctx.beginPath();ctx.moveTo(toX(shade.points[0][0]),toY(shade.points[0][1]));
        shade.points.slice(1).forEach(p=>ctx.lineTo(toX(p[0]),toY(p[1])));ctx.closePath();ctx.fill();
      }
      for(const s of series){
        ctx.strokeStyle=s.color;ctx.lineWidth=s.width??1.7;ctx.setLineDash(s.dash?[5,4]:[]);
        ctx.beginPath();let open=false;
        for(const pt of s.points){
          const xx=pt[s.x||"t"],yy=pt[s.y];
          if(!Number.isFinite(xx)||!Number.isFinite(yy)){open=false;continue;}
          if(open)ctx.lineTo(toX(xx),toY(yy)); else{ctx.moveTo(toX(xx),toY(yy));open=true;}
        }
        ctx.stroke();ctx.setLineDash([]);
      }
      function line(v,color,dash){ctx.strokeStyle=color;ctx.lineWidth=1;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(toX(v),y0);ctx.lineTo(toX(v),y0+gh);ctx.stroke();ctx.setLineDash([]);}
      markers.forEach((m,i)=>{
        if(m.x<a||m.x>b)return;
        line(m.x,m.color||"#738890",[4,4]);
        if(m.label){
          ctx.fillStyle=m.color||colors.ink;ctx.textAlign="left";ctx.font="700 10px 'IBM Plex Mono', Consolas, monospace";
          const left=Math.max(x0+4,Math.min(toX(m.x)+3,x0+gw-ctx.measureText(m.label).width-4));
          ctx.fillText(m.label,left,y0+13+i%2*13);
        }
      });
      if(Number.isFinite(cursor))line(cursor,"#294d4a",[]);
      if(pointer!==null&&pointer>=a&&pointer<=b)line(pointer,"#7a888a",[2,3]);
      ctx.restore();
      chartReset.hidden=a===full[0]&&b===full[1];
    }
    const observer=new ResizeObserver(draw);observer.observe(canvas);
    document.fonts?.ready.then(draw);
    function zoom(factor,mid=(a+b)/2){
      const half=(b-a)*factor/2;
      if(half<=0)return;
      const minSpan=(full[1]-full[0])*.016;
      if(half*2<minSpan)return;
      a=Math.max(full[0],mid-half);b=Math.min(full[1],mid+half);draw();
    }
    canvas.addEventListener("dblclick",ev=>{if(fromX)zoom(.55,fromX(ev.offsetX));});
    canvas.addEventListener("keydown",ev=>{
      if(ev.key==="+"||ev.key==="="||ev.key==="-"){ev.preventDefault();zoom(ev.key==="-"?1.65:.6);}
      else if(ev.key==="Home"){ev.preventDefault();[a,b]=full;draw();}
    });
    chartReset.onclick=()=>{[a,b]=full;draw();};
    canvas.addEventListener("pointermove",ev=>{
      if(!area||!fromX)return;
      const [x0,y0,w,h]=area;
      if(ev.offsetX<x0||ev.offsetX>x0+w||ev.offsetY<y0||ev.offsetY>y0+h){tt.hidden=true;pointer=null;draw();return;}
      pointer=fromX(ev.offsetX);
      const values=series.filter(s=>s.name&&s.points.length).map(s=>{
        let lo=0,hi=s.points.length-1;
        while(hi-lo>1){const mid=(lo+hi)>>1;if(s.points[mid][s.x||"t"]>pointer)hi=mid;else lo=mid;}
        const sample=[s.points[lo],s.points[hi]].sort((x,y)=>Math.abs(x[s.x||"t"]-pointer)-Math.abs(y[s.x||"t"]-pointer))[0];
        return s.name+": "+fmt(sample[s.y],3);
      });
      tt.textContent=fmt(pointer,4)+"\n"+values.join("\n");
      tt.style.left=Math.max(8,Math.min(canvas.clientWidth-150,ev.offsetX+12))+"px";tt.style.top="55px";
      tt.hidden=false;draw();
    });
    canvas.addEventListener("pointerleave",()=>{tt.hidden=true;pointer=null;draw();});
    canvas.addEventListener("click",ev=>{
      if(onSeek&&area&&ev.offsetX>=area[0]&&ev.offsetX<=area[0]+area[2])onSeek(fromX(ev.offsetX));
    });
    draw();
    return {setCursor(x){cursor=x;draw();},dispose(){observer.disconnect();}};
  }
  function machine(canvas,mode,{compact=false}={}){
    let last,settings;
    function render(x,config){
      last=x;settings=config;
      const z=fit(canvas);if(!z||!x)return;
      const {ctx,w,h}=z, cx=w*.5,cy=h*(compact ? .5 : .52),r=Math.min(w*(compact ? .42 : .36),h*(compact ? .43 : .39));
      if(!compact||h>135){
        ctx.strokeStyle="#edf1f3";
        for(let k=0;k<w;k+=24){ctx.beginPath();ctx.moveTo(k,0);ctx.lineTo(k,h);ctx.stroke();}
        for(let k=0;k<h;k+=24){ctx.beginPath();ctx.moveTo(0,k);ctx.lineTo(w,k);ctx.stroke();}
      }
      const point=(rr,a)=>[cx+rr*Math.cos(a),cy-rr*Math.sin(a)];
      const circ=(rr,fill,stroke,line=1)=>{
        ctx.beginPath();ctx.arc(cx,cy,rr,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=line;ctx.strokeStyle=stroke;ctx.stroke();}
      };
      circ(r*1.04,"#dce7e2","#49666b",1.4);circ(r*.88,"#f6faf6","#51706e");circ(r*.75,"#edf4ee","#91a8a1",1);
      const thetaM=x.thetaM||0, theta=x.thetaR||0,pp=config.poles/2;
      const phases=[{n:"A",c:colors.orange},{n:"B",c:colors.teal},{n:"C",c:colors.blue}];
      const slots=Math.max(12,Math.min(36,config.poles*6));
      for(let i=0;i<slots;i++){
        const a=P.TAU*i/slots, [xx,yy]=point(r*.955,a);
        const phase=phases[Math.floor((i%6)/2)];
        const current=[x.ia,x.ib,x.ic][Math.floor((i%6)/2)]??0;
        const strength=Math.min(1,Math.abs(current)/(mode==="im"?250:mode==="sm"?1.5:25));
        ctx.beginPath();ctx.arc(xx,yy,Math.min(7,r*.067),0,P.TAU);ctx.fillStyle=phase.c;ctx.globalAlpha=.35+.65*strength;ctx.fill();ctx.globalAlpha=1;
        if(slots<26&&r>57){ctx.fillStyle="#fff";ctx.font="700 8px 'IBM Plex Mono', Consolas, monospace";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(current<0?"×":"•",xx,yy);}
      }
      circ(r*.64,"#a8bfba","#416866",1.4);
      if(mode==="im"){
        const bands=config.rotor==="double"?[.57,.47]:[.55];
        for(let a=0;a<bands.length;a++){
          const radius=r*bands[a], count=config.rotor==="wound"?Math.min(16,config.poles*3):20;
          for(let i=0;i<count;i++){
            const th=thetaM+P.TAU*i/count,[xx,yy]=point(radius,th);
            const current=Math.cos(pp*th-(x.rotorPhase||0));
            ctx.beginPath();ctx.arc(xx,yy,r*(config.rotor==="wound"?.051:.035),0,P.TAU);ctx.fillStyle=current>=0?"#7d441a":"#9b6934";
            ctx.globalAlpha=.38+Math.min(.62,Math.abs(x.rotorCurrent||0)/185);ctx.fill();ctx.globalAlpha=1;
          }
        }
      }else{
        const poles=Math.min(12,config.poles);
        for(let i=0;i<poles;i++){
          const a=thetaM+P.TAU*i/poles, [xx,yy]=point(r*.44,a);
          ctx.save();ctx.translate(xx,yy);ctx.rotate(-a);
          ctx.fillStyle=i%2===0?"#286c60":"#aa582b";
          const shape=mode==="sm"&&config.geometry==="round"?.25:.33;
          ctx.fillRect(-r*.14,-r*.11,r*shape,r*.22);ctx.restore();
          const [tx,ty]=point(r*.49,a);
          if(r>38){ctx.font="800 10px 'IBM Plex Mono', Consolas, monospace";ctx.fillStyle="#fff";ctx.textAlign="center";ctx.fillText(i%2?"S":"N",tx,ty);}
          if(mode==="sm"){
            for(const d of [-.10,.10]){
              const [dx,dy]=point(r*.59,a+d);ctx.beginPath();ctx.arc(dx,dy,r*.027,0,P.TAU);ctx.fillStyle=colors.damper;
              ctx.globalAlpha=.45+Math.min(.55,(x.damper||0)*2);ctx.fill();ctx.globalAlpha=1;
            }
          }
        }
      }
      circ(r*.165,"#284a51","#fafdf9",2);
      function arrow(a,len,color,label,dash){
        const [xx,yy]=point(len,a),[l1,l2]=[point(len-r*.11,a-.11),point(len-r*.11,a+.11)];
        ctx.save();ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=2.5;ctx.setLineDash(dash?[5,4]:[]);
        ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(xx,yy);ctx.stroke();ctx.setLineDash([]);
        ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(...l1);ctx.lineTo(...l2);ctx.closePath();ctx.fill();
        if(r>55){const [lx,ly]=point(len+r*.12,a);ctx.font="800 11px 'IBM Plex Mono', Consolas, monospace";ctx.textAlign="center";ctx.fillText(label,lx,ly);}
        ctx.restore();
      }
      const fieldAngle=(x.fluxAngle??x.theta??0)/pp;
      if(mode==="sm")arrow((x.busAngle??0)/pp,r*.90,colors.blue,"Bus",true);
      if(mode!=="im"||x.flux>.03)arrow(fieldAngle,r*.78,colors.teal,mode==="im"?"Flux":mode==="sm"?"Field":"PM");
      if(mode==="im")arrow(theta/pp,r*.60,colors.blue,"Rotor",true);
      circ(r*.062,"#eef8ed","");
      if(!compact){
        ctx.fillStyle="#3c5b5d";ctx.font="700 12px 'IBM Plex Mono', Consolas, monospace";ctx.textAlign="left";ctx.textBaseline="alphabetic";
        ctx.fillText("STATOR",13,20);
        ctx.font="600 11px 'IBM Plex Mono', Consolas, monospace";ctx.fillText("Mechanical cross-section",13,h-11);
      }
    }
    const redraw=()=>{if(last&&settings&&canvas.isConnected)render(last,settings);};
    const ob=new ResizeObserver(redraw);ob.observe(canvas);
    document.fonts?.ready.then(redraw);
    return {render,dispose(){ob.disconnect();}};
  }
  function spaceVector(canvas){
    let model;
    function draw(){
      const fitCanvas=fit(canvas);
      if(!fitCanvas||!model)return;
      const {w,h,ctx}=fitCanvas, cx=w/2,cy=h/2,scale=Math.min(w,h)*.58;
      const point=(radius,theta)=>[cx+scale*radius*Math.cos(theta),cy-scale*radius*Math.sin(theta)];
      const corners=Array.from({length:6},(_,i)=>point(2/3,i*Math.PI/3));
      const active=[corners[model.sector],corners[(model.sector+1)%6]];
      function path(points,color,width,close=false){
        ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(p=>ctx.lineTo(...p));
        if(close)ctx.closePath();
        ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
      }
      path([[cx-1.3*scale/2,cy],[cx+1.3*scale/2,cy]],colors.line,1);
      path([[cx,cy-.79*scale],[cx,cy+.79*scale]],colors.line,1);
      path(corners,"#96a7ac",1.2,true);
      ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(cx,cy,scale/Math.sqrt(3),0,P.TAU);
      ctx.strokeStyle="#96a7ac";ctx.stroke();ctx.setLineDash([]);
      active.forEach((pt,i)=>path([[cx,cy],pt],i===0?colors.orange:colors.blue,2));
      const command=point(model.magnitude,model.phase);
      path([[cx,cy],command],colors.teal,2.8);
      ctx.fillStyle=colors.teal;ctx.beginPath();ctx.arc(...command,4,0,P.TAU);ctx.fill();
      ctx.textBaseline="middle";ctx.textAlign="center";ctx.font="600 11px 'IBM Plex Mono', Consolas, monospace";
      corners.forEach((_,i)=>{
        ctx.fillStyle=i===model.sector?colors.orange:i===(model.sector+1)%6?colors.blue:colors.muted;
        ctx.fillText("V"+(i+1),...point(.78,i*Math.PI/3));
      });
      ctx.fillStyle=colors.muted;ctx.fillText("−d",cx,cy-.76*scale);ctx.fillText("q",cx+.77*scale,cy+13);
    }
    new ResizeObserver(draw).observe(canvas);
    document.fonts?.ready.then(draw);
    return value=>{model=value;draw();};
  }
  root.Visuals={colors,svg,fmt,chart,machine,spaceVector,reduced};
})(globalThis);
