/* Balanced-machine models. q + j d uses the amplitude-invariant qd convention used in the course. */
(function (root) {
  "use strict";
  const TAU = 2 * Math.PI, BASE = TAU * 60, RPM = 60 / TAU;
  const clamp = (x,a,b) => Math.max(a,Math.min(b,x));
  const angle = x => Math.atan2(Math.sin(x), Math.cos(x));
  const phase = [0, -TAU / 3, TAU / 3];
  const range = (n, lo, hi) => Array.from({length:n}, (_,i) => lo+(hi-lo)*i/(n-1));
  const rotate = (q,d,theta) => [q*Math.cos(theta)-d*Math.sin(theta),q*Math.sin(theta)+d*Math.cos(theta)];
  const abc = (q,d,theta) => phase.map(a=>q*Math.cos(theta+a)+d*Math.sin(theta+a));
  const qd = (values,theta) => {
    let q=0,d=0;
    values.forEach((v,i)=>{q+=v*Math.cos(theta+phase[i]); d+=v*Math.sin(theta+phase[i]);});
    return [2*q/3,2*d/3];
  };
  const rms = arr => Math.sqrt(arr.reduce((s,x)=>s+x*x,0)/Math.max(1,arr.length));
  const add = (x,k,h) => x.map((v,i)=>v+h*k[i]);
  function rk4(f,x,t,h) {
    const a=f(t,x), b=f(t+h/2,add(x,a,h/2)), c=f(t+h/2,add(x,b,h/2)), d=f(t+h,add(x,c,h));
    return x.map((v,i)=>v+h*(a[i]+2*b[i]+2*c[i]+d[i])/6);
  }
  function bisect(f,a,b) {
    let fa=f(a), fb=f(b);
    if (Math.abs(fa)<1e-10) return a;
    if (Math.abs(fb)<1e-10) return b;
    if (fa*fb>0) return null;
    for(let i=0;i<40;i++){
      const m=(a+b)/2, fm=f(m);
      if(fa*fm<=0){b=m;fb=fm;}else{a=m;fa=fm;}
    }
    return (a+b)/2;
  }
  function crossings(f,a,b,n=240) {
    const xs=range(n+1,a,b), result=[];
    for(let i=1;i<xs.length;i++){
      if (f(xs[i-1])*f(xs[i])<=0) {
        const x=bisect(f,xs[i-1],xs[i]);
        if(!result.length || Math.abs(x-result.at(-1))>1e-7)result.push(x);
      }
    }
    return result;
  }
  const slope = (f,x) => (f(x+1e-5)-f(x-1e-5))/2e-5;
  const complex = {
    add:(a,b)=>[a[0]+b[0],a[1]+b[1]],
    sub:(a,b)=>[a[0]-b[0],a[1]-b[1]],
    mul:(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],
    scale:(a,b)=>[a[0]*b,a[1]*b],
    div:(a,b)=>[(a[0]*b[0]+a[1]*b[1])/(b[0]**2+b[1]**2),(a[1]*b[0]-a[0]*b[1])/(b[0]**2+b[1]**2)],
    abs:a=>Math.hypot(...a),
    sqrt:a=>[Math.sqrt(Math.max(0,(Math.hypot(...a)+a[0])/2)),
      (a[1]<0?-1:1)*Math.sqrt(Math.max(0,(Math.hypot(...a)-a[0])/2))]
  };
  const C=complex;
  // Induction-motor magnetization curve, positive branch in scaled volts and peak A.
  const magnetization=[[0.0,0.0],[562.2,10.200000000000001],[1124.4,20.299999999999997],[1426.7,30.5],[1626.9,40.7],[1727.1000000000001,50.9],[1827.2,61.0],[1889.7,71.2],[1939.8,81.4],[1989.9,91.6],[2002.5,101.7],[2015.0000000000002,111.9],[2027.4,122.1],[2039.8999999999999,132.20000000000002],[2052.5,142.4],[2065.0,152.60000000000002],[2072.5,162.8],[2082.6,172.9],[2090.0,183.10000000000002],[2097.6,193.3],[2102.6,203.5],[2106.3,213.60000000000002],[2110.0,223.8],[2113.7999999999997,234.0],[2117.6,244.2],[2121.3,254.30000000000004],[2125.0,264.5],[2128.8999999999996,274.7],[2132.6,284.8],[2136.2999999999997,295.0],[2140.1,305.20000000000005],[2143.9,315.40000000000003],[2147.6000000000004,325.5],[2151.3,335.7],[2155.1,345.9],[2158.9,356.1],[2162.6,366.20000000000005],[2166.3,376.40000000000003],[2170.2,386.6],[2173.9,396.7],[2177.6,406.9],[2181.4,417.1],[2185.2,427.3],[2188.8999999999996,437.40000000000003],[2192.6,447.6],[2196.4,457.8],[2200.2000000000003,468.0],[2203.9,478.1],[2207.6,488.3],[2211.5,498.5],[2215.2,508.6000000000001],[2218.9,518.8000000000001],[2222.6,529.0],[2226.5,539.2],[2230.2,549.3],[2233.9,559.5],[2237.8,569.6999999999999],[2241.5,579.9],[2245.2000000000003,590.0],[2248.9,600.1999999999999],[2252.8,610.4000000000001],[2256.5,620.6],[2260.2000000000003,630.7]].map(([v,i])=>[v/BASE,i]);
  const imDefaults={poles:4, frequency:60, voltage:2300, rotor:"single", rr:.187, external:0,
    rs:.262, xls:1.206, xlr:1.206, xm:56.02, inertia:11.06, load:0, saturation:0, scenario:"startup"};
  const smDefaults={poles:2, frequency:60, voltage:1, excitation:2.48, xd:1.8, xq:1.8,
    xdp:.319984, inertia:5.6, torque:.85, clear:.30, geometry:"round"};
  const blDefaults={vdc:45, poles:8, angle:0, load:1.5, conduction:180, form:"switched"};
  const driveDefaults={voltage:460,rs:.087,rr:.228,xls:.302,xlr:.302,xm:13.08,inertia:1.331};
  function imParameters(config) {
    const p={...imDefaults,...config};
    const pp=p.poles/2, we=TAU*p.frequency;
    const cage=p.rotor==="double"
      ? [{r:.730745279*p.rr/.187,x:.239252115},{r:.251311363*p.rr/.187,x:2.149855319}]
      : [{r:p.rr+(p.rotor==="wound"?p.external:0),x:p.xlr}];
    return {...p,pp,we,sync:we/pp,cage,lm:p.xm/BASE,ls:[p.xls/BASE,...cage.map(x=>x.x/BASE)],
      r:[p.rs,...cage.map(x=>x.r)], peak:p.voltage*Math.sqrt(2/3)};
  }
  function sharedCurrents(x,ls,lm,saturation=0) {
    const n=ls.length;
    let aq=0,ad=0,inv=0;
    for(let i=0;i<n;i++){aq+=x[2*i]/ls[i]; ad+=x[2*i+1]/ls[i]; inv+=1/ls[i];}
    const lin=inv+1/lm, mag=Math.hypot(aq,ad);
    let mf=mag/lin;
    if(saturation>0){
      const level=v=>(inv+(1-saturation)/lm)*v[0]+saturation*v[1];
      let lo=0,hi=magnetization.length-1;
      while(hi-lo>1){const mid=(lo+hi)>>1;if(level(magnetization[mid])>mag)hi=mid;else lo=mid;}
      const left=magnetization[lo],right=magnetization[hi], lower=level(left);
      mf=left[0]+(right[0]-left[0])*(mag-lower)/(level(right)-lower);
    }
    const g=mag>0?mf/mag:0, mq=aq*g, md=ad*g;
    return {mq,md,i:Array.from({length:n},(_,i)=>[(x[2*i]-mq)/ls[i],(x[2*i+1]-md)/ls[i]])};
  }
  function imRun(config={}, options={}) {
    const p=imParameters(config), n=p.ls.length, m=2*n, drive=options.drive;
    const reference=options.reference??(t=>(options.target??1)*p.sync*(t<1.6 ? .72+.28*Math.min(t/1.2,1) : 1.20));
    const vmax=(options.vdc??910.8)/Math.sqrt(3);
    const duration=options.duration??(p.scenario==="reversal"?1.2:p.scenario==="voltage"?5:2.5);
    const steps=Math.ceil(duration/(options.step??.00025)), h=duration/steps;
    const every=Math.max(1,Math.floor(steps/(options.points??2000)));
    let y=Array(m+3).fill(0);
    if(p.scenario==="reversal") {
      const xs=(p.ls[0]+p.lm)*p.we, den=p.rs*p.rs+xs*xs;
      const iq=p.peak*p.rs/den,id=p.peak*xs/den;
      y[0]=(p.ls[0]+p.lm)*iq; y[1]=(p.ls[0]+p.lm)*id;
      for(let k=1;k<n;k++){y[2*k]=p.lm*iq;y[2*k+1]=p.lm*id;}
      y[m]=p.sync;
    }
    const loadAt=(t,w)=>drive?(options.load??1)*(39.6+.00445813*w*w)*(options.reference||t>=.8 ? 1 : .45):
      p.scenario==="reversal" ? (t<.1?0:t<.6?p.load:-p.load) :
      p.scenario==="step" ? (t<.8?0:p.load) : p.load;
    const command=(t,x,c)=>{
      const w=x[m], omega=p.pp*w;
      if(!drive)return {we:p.we,vq:p.peak*(p.scenario==="voltage"?(t<3.5?.70:1.05):1),vd:0,iqStar:NaN,idStar:NaN};
      const speedRef=reference(t);
      if(drive==="vhz") {
        const f=Math.max(0,speedRef/p.sync), wanted=p.peak*f;
        return {we:p.we*f,vq:Math.min(vmax,wanted),vd:0,voltageRequest:wanted,iqStar:NaN,idStar:NaN};
      }
      const idStar=.946711/p.lm, iqStar=clamp(9*(speedRef-w)+x[m+3],-100,100);
      const estimatedResistance=(options.rotorEstimate??1)*p.r[1];
      const we=omega+(estimatedResistance/(p.ls[1]+p.lm))*(iqStar/idStar);
      const [iq,id]=c.i[0], kp=2.5;
      let vq=p.rs*iq+we*x[1]+kp*(iqStar-iq);
      let vd=p.rs*id-we*x[0]+kp*(idStar-id);
      const voltageRequest=Math.hypot(vq,vd);
      const cap=Math.min(1,vmax/Math.max(1e-8,voltageRequest));
      vq*=cap; vd*=cap;
      return {we,vq,vd,voltageRequest,iqStar,idStar};
    };
    if(drive)y.push(0);
    const value=(t,x)=>{
      const c=sharedCurrents(x,p.ls,p.lm,p.saturation);
      const k=command(t,x,c), w=x[m], [iq,id]=c.i[0];
      const tq=1.5*p.pp*(x[1]*iq-x[0]*id);
      return {c,k,w,iq,id,tq,load:loadAt(t,w)};
    };
    const rate=(t,x)=>{
      const {c,k,w,tq,load}=value(t,x);
      const out=[];
      for(let i=0;i<n;i++){
        const rotating=k.we-(i?p.pp*w:0);
        out.push((i?0:k.vq)-p.r[i]*c.i[i][0]-rotating*x[2*i+1],
          (i?0:k.vd)-p.r[i]*c.i[i][1]+rotating*x[2*i]);
      }
      out.push((tq-load)/p.inertia,w,k.we);
      if(drive){
        const e=reference(t)-w;
        const unclamped=9*e+x[m+3];
        const canIntegrate=Math.abs(unclamped)<100||e*unclamped<0;
        out.push(drive==="ifoc"&&canIntegrate ? 12*e : 0);
      }
      return out;
    };
    const data=[];
    for(let j=0;j<=steps;j++){
      const t=j*h;
      if(j%every===0 || j===steps){
        const {c,k,w,iq,id,tq,load}=value(t,y);
        const theta=y[m+2], thetaM=y[m+1], currents=abc(iq,id,theta);
        const stator=rotate(iq,id,-theta);
        const rotor=rotate(iq,id,p.pp*thetaM-theta);
        const rotorI=rotate(c.i[1][0],c.i[1][1],-theta);
        const voltage=abc(k.vq,k.vd,theta);
        const bus=options.vdc??910.8, carrier=((t*1800)%1), triangle=1-4*Math.abs(carrier-.5);
        // Compare a representative PWM pole state. The integrated drive plant uses average voltage.
        const gates=voltage.map(v=>2*v/bus>=triangle?1:0);
        const neutral=gates.reduce((a,b)=>a+b,0)/3;
        data.push({t,omega:w,rpm:w*RPM,torque:tq,load,ia:currents[0],ib:currents[1],ic:currents[2],
          iq,id,stationaryQ:stator[0],stationaryD:stator[1],rotorQ:rotor[0],rotorD:rotor[1],
          rotorCurrent:Math.hypot(...rotorI), rotorPhase:Math.atan2(-rotorI[1],rotorI[0]),
          slip:(k.we-p.pp*w)/Math.max(k.we,1e-8), thetaM,thetaR:p.pp*thetaM,theta,
          fluxAngle:angle(theta-Math.atan2(c.md,c.mq)), flux:Math.hypot(c.mq,c.md),
          va:voltage[0],gate:gates[0],pwm:(gates[0]-neutral)*bus,frequency:k.we/TAU,
          iqStar:k.iqStar,idStar:k.idStar,speedRef:drive ? reference(t) : NaN,
          rotorFluxQ:y[2],rotorFluxD:y[3],voltageRequest:k.voltageRequest,voltagePeak:Math.hypot(k.vq,k.vd)});
      }
      if(j<steps) y=rk4(rate,y,t,h);
      if(!y.every(Number.isFinite))throw Error("The machine state diverged. Restore the preset or use milder settings.");
    }
    return {p,data};
  }
  function imCurve(config={}){
    const p=imParameters(config), ratio=p.we/BASE;
    return range(241,-.15,1).map(s=>{
      if(Math.abs(s)<1e-8)return {rpm:p.sync*RPM,torque:0,slip:0};
      const z=p.cage.map(c=>[c.r/s,c.x*ratio]);
      let lambda=p.peak/p.we, ea=[0,0];
      for(let i=0;i<(p.saturation?7:1);i++){
        const nominal=lambda/p.lm;
        let field=nominal;
        if(p.saturation){
          const left=magnetization.findLastIndex(k=>k[0]<=lambda);
          const a=magnetization[Math.max(0,Math.min(left,magnetization.length-2))];
          const b=magnetization[Math.max(1,Math.min(left+1,magnetization.length-1))];
          field=(1-p.saturation)*nominal+p.saturation*(a[1]+(b[1]-a[1])*(lambda-a[0])/(b[0]-a[0]));
        }
        const zm=[0,lambda/Math.max(1e-8,field)*p.we];
        const par=C.div([1,0],z.reduce((a,b)=>C.add(a,C.div([1,0],b)),C.div([1,0],zm)));
        ea=C.mul(C.div([p.voltage/Math.sqrt(3),0],C.add([p.rs,p.xls*ratio],par)),par);
        lambda=.75*lambda+.25*C.abs(ea)*Math.SQRT2/p.we;
      }
      const tq=3/p.sync*z.reduce((acc,zk)=>acc+C.abs(C.div(ea,zk))**2*zk[0],0);
      return {rpm:(1-s)*p.sync*RPM,torque:tq,slip:s};
    }).sort((a,b)=>a.rpm-b.rpm);
  }
  function smParameters(config={}) {
    const p={...smDefaults,...config}, leakage=.19;
    if(!(p.xdp>leakage&&p.xdp<p.xd))throw Error("Set d-axis transient reactance between 0.19 pu and synchronous d-axis reactance.");
    const xmd=p.xd-leakage, xmq=p.xq-leakage, xlf=xmd*(p.xdp-leakage)/(p.xd-p.xdp);
    return {...p,xmd,xmq,xlf,pp:p.poles/2,we:TAU*p.frequency,
      qL:[leakage,.8125,.0939],dL:[leakage,xlf,.08125],
      qR:[.003,.00178,.00841],dR:[.003,.000929,.01334]};
  }
  const sineCurve=(a,b)=>d=>a*Math.sin(d)+b*Math.sin(2*d);
  function smAnalysis(config={}){
    const p=smParameters(config), vm=p.voltage, tm=p.torque, ex=p.excitation;
    const a=ex*vm/p.xd,b=vm*vm/2*(1/p.xq-1/p.xd), steady=sineCurve(a,b);
    const initial=crossings(d=>steady(d)-tm,0,Math.PI).find(d=>slope(steady,d)>0);
    if(initial===undefined)throw Error("No stable pre-fault operating point. Lower mechanical torque or increase excitation.");
    const id0=(ex-vm*Math.cos(initial))/p.xd;
    const eqp=ex-(p.xd-p.xdp)*id0;
    const at=eqp*vm/p.xdp,bt=vm*vm/2*(1/p.xq-1/p.xdp), transient=sineCurve(at,bt);
    const atStable=crossings(d=>transient(d)-tm,0,Math.PI).find(d=>slope(transient,d)>0);
    const unstable=crossings(d=>transient(d)-tm,initial,Math.PI).find(d=>slope(transient,d)<0);
    function decel(from) {
      return unstable===undefined?NaN:at*(Math.cos(from)-Math.cos(unstable))+
        bt*(Math.cos(2*from)-Math.cos(2*unstable))/2-tm*(unstable-from);
    }
    const critical=unstable===undefined?null:bisect(d=>decel(d)-tm*(d-initial),
      Math.max(initial,atStable??initial),unstable);
    const time=critical===null?null:Math.sqrt(4*p.inertia*(critical-initial)/(p.we*tm));
    return {p,initial,unstable,critical,time,eqp,steady,transient,decel,
      curve:range(181,0,Math.PI).map(d=>({deg:d*180/Math.PI,angle:d,sstac:steady(d),attac:transient(d),tm}))};
  }
  function smEquilibrium(p) {
    const rs=p.qR[0], ex=p.excitation;
    const at=d=>{
      const u=p.voltage*Math.cos(d)-ex,v=p.voltage*Math.sin(d), det=p.xd*p.xq+rs*rs;
      const iq=(rs*u-p.xd*v)/det, id=(p.xq*u+rs*v)/det;
      const mq=p.xmq*iq, md=p.xmd*id+ex, fq=mq+p.qL[0]*iq, fd=md+p.dL[0]*id;
      return {iq,id,mq,md,fq,fd,torque:fq*id-fd*iq};
    };
    const balance=d=>at(d).torque-p.torque;
    const d=crossings(balance,0,Math.PI).find(x=>slope(balance,x)>0);
    if(d===undefined)throw Error("No stable equilibrium in the six-flux model at this mechanical torque and excitation.");
    const {mq,md,fq,fd}=at(d);
    return [fq,mq,mq,fd,md+p.xlf*ex/p.xmd,md,1,d];
  }
  function smRun(config={},options={}){
    const a=smAnalysis(config),p=a.p;
    const duration=options.duration??4.2, h0=options.step??.0004, sample=options.sample??.0016;
    const events=[1,1+p.clear,duration].filter(x=>x>0&&x<=duration).sort((x,y)=>x-y);
    let x=smEquilibrium(p),t=0,nextRecord=sample, index=0, records=[];
    function measure(t,y){
      const axis=(start,l,m)=>{
        const mutual=l.reduce((v,lx,i)=>v+y[start+i]/lx,0)/(1/m+l.reduce((v,lx)=>v+1/lx,0));
        return l.map((lx,i)=>(y[start+i]-mutual)/lx);
      };
      const q=axis(0,p.qL,p.xmq),d=axis(3,p.dL,p.xmd);
      const te=y[0]*d[0]-y[3]*q[0];
      return {q,d,te};
    }
    const record=()=>{
      const {q,d,te}=measure(t,x); const theta=p.we*t+x[7];
      records.push({t,delta:x[7],degrees:x[7]*180/Math.PI,omega:x[6],rpm:x[6]*p.we/p.pp*RPM,
        torque:te,ia:abc(q[0],d[0],theta)[0],field:d[1],damper:Math.hypot(q[1],q[2],d[2]),
        theta,thetaM:theta/p.pp, fluxAngle:theta, busAngle:p.we*t, bus:t>=1&&t<1+p.clear?0:p.voltage});
    };
    record();
    while(t<duration-1e-10){
      while(index<events.length&&events[index]<=t+1e-10)index++;
      const h=Math.min(h0,duration-t,(events[index]??duration)-t,nextRecord-t);
      const bus=t>=1-1e-10&&t<1+p.clear-1e-10?0:p.voltage;
      const rate=(_,y)=>{
        const {q,d,te}=measure(0,y), speed=y[6],dlt=y[7],wb=p.we;
        return [wb*(bus*Math.cos(dlt)-p.qR[0]*q[0]-speed*y[3]),-wb*p.qR[1]*q[1],-wb*p.qR[2]*q[2],
          wb*(bus*Math.sin(dlt)-p.dR[0]*d[0]+speed*y[0]),
          wb*p.dR[1]*(p.excitation/p.xmd-d[1]),-wb*p.dR[2]*d[2],
          (p.torque-te)/(2*p.inertia),wb*(speed-1)];
      };
      x=rk4(rate,x,t,h); t+=h;
      if(t>=nextRecord-1e-10||t>=duration-1e-10){record();nextRecord+=sample;}
    }
    const clearing=nearest(records,1+p.clear);
    const slip=records.find(d=>d.t>1+p.clear&&d.delta>Math.PI*1.2);
    return {...a,data:records,clearing,lost:!!slip};
  }
  function smBoundary(config={}){
    const run=clear=>smRun({...config,clear},{duration:8,step:.0005,sample:.0032});
    let lo=.02,hi=.85;
    let stable=run(lo),unstable=run(hi);
    if(stable.lost||!unstable.lost)return null;
    while(hi-lo>.0005){
      const mid=(lo+hi)/2, trial=run(mid);
      if(trial.lost){hi=mid;unstable=trial;}
      else{lo=mid;stable=trial;}
    }
    return {lo,hi,stable,unstable};
  }
  function blRun(config={},options={}){
    const p={...blDefaults,...config}, pp=p.poles/2, R=.25,L=.000375,pm=.0215,J=.00022;
    const h=1/40000, dur=options.duration??2.5, advance=p.angle*Math.PI/180;
    let x=[0,0,0,0,0]; // ia, ib, ic, mechanical speed, electrical angle
    const data=[];
    function electrical(x){
      const th=x[4], w=x[3], cs=phase.map(a=>Math.cos(th+advance+a));
      const high=cs.indexOf(Math.max(...cs)),low=cs.indexOf(Math.min(...cs));
      const off=3-high-low;
      const emf=phase.map(a=>pp*w*pm*Math.cos(th+a));
      const gates=cs.map((v,i)=>p.conduction===180?(v>=0?1:-1):i===off?0:i===high?1:-1);
      const mean=gates.reduce((a,b)=>a+b,0)/3;
      let v=gates.map(g=>(g-mean)*p.vdc/2);
      if(p.conduction===120&&p.form==="switched") v[off]=emf[off];
      if(p.form==="averaged"){
        // Average inverter equations for 180-degree and 120-degree conduction.
        if(p.conduction===180){
          const peak=2*p.vdc/Math.PI;
          v=cs.map(z=>peak*z);
        }else{
          const shift=advance-Math.PI/6, m=Math.sqrt(3)/Math.PI, k=3*m/4, em=pp*w*pm;
          const vq=m*Math.cos(shift)*p.vdc+(.5-k*Math.cos(2*shift))*em;
          const vd=-m*Math.sin(shift)*p.vdc+k*Math.sin(2*shift)*em;
          v=abc(vq,vd,th);
        }
      }
      return {high,low,off,emf,gates,v,th,w};
    }
    for(let n=0;n<=dur/h+1e-6;n++){
      const t=n*h, e=electrical(x);
      if(p.conduction===120&&p.form==="switched"&&Math.abs(x[e.off])>1e-12){
        const half=(x[e.high]-x[e.low])/2;
        x[e.high]=half;x[e.low]=-half;x[e.off]=0;
      }
      const load=t>=1?p.load:0;
      function stateRate(_,y){
        const k=electrical(y), em=phase.reduce((s,a,i)=>s+y[i]*pp*pm*Math.cos(k.th+a),0);
        let di=k.v.map((v,i)=>(v-R*y[i]-k.emf[i])/L);
        if(p.conduction===120&&p.form==="switched"){
          const dh=(p.vdc-R*(y[e.high]-y[e.low])-(k.emf[e.high]-k.emf[e.low]))/(2*L);
          di=[0,0,0];di[e.high]=dh;di[e.low]=-dh;
        }
        return [...di,(em-load-.12*clamp(k.w/.10,-1,1))/J,pp*k.w];
      }
      if(n%20===0){
        const torque=phase.reduce((s,a,i)=>s+x[i]*pp*pm*Math.cos(e.th+a),0);
        data.push({t,omega:e.w,rpm:e.w*RPM,thetaM:e.th/pp,thetaR:e.th,torque,load,
          ia:x[0],ib:x[1],ic:x[2],ea:e.emf[0],va:e.v[0],idc:e.v.reduce((s,v,i)=>s+v*x[i],0)/p.vdc,gate:e.gates[0],fluxAngle:e.th-Math.PI/2,
          sector:(Math.floor((e.th+advance)/(Math.PI/3))%6+6)%6+1});
      }
      if(n<dur/h)x=rk4(stateRate,x,t,h);
    }
    return {p,data};
  }
  const bridgeStates=[[1,0,0],[1,1,0],[0,1,0],[0,1,1],[0,0,1],[1,0,1],[0,0,0],[1,1,1]];
  function svmPeriod({degrees,index,bus,ratio}){
    const wrapped=(degrees%360+360)%360, sectorWidth=Math.PI/3;
    const sector=Math.floor(wrapped/60), phase=wrapped*Math.PI/180, offset=(wrapped%60)*Math.PI/180;
    const appliedIndex=Math.min(index,2/Math.sqrt(3)), magnitude=appliedIndex/2;
    const period=1e6/(ratio*60);
    const t1=Math.sqrt(3)*period*magnitude*Math.sin(sectorWidth-offset);
    const t2=Math.sqrt(3)*period*magnitude*Math.sin(offset);
    const t0=Math.max(0,period-t1-t2);
    const adjacent=[[sector,t1],[(sector+1)%6,t2]];
    if(sector%2)adjacent.reverse();
    const [nearZero,nearOne]=adjacent;
    const sequence=[[6,t0/4],[nearZero[0],nearZero[1]/2],[nearOne[0],nearOne[1]/2],
      [7,t0/2],[nearOne[0],nearOne[1]/2],[nearZero[0],nearZero[1]/2],[6,t0/4]];
    let elapsed=0;
    const segments=sequence.map(([state,dwell])=>{
      const start=elapsed;
      elapsed+=dwell;
      const gates=bridgeStates[state], neutral=(gates[0]+gates[1]+gates[2])/3;
      return {start,end:elapsed,gates,va:(gates[0]-neutral)*bus,vb:(gates[1]-neutral)*bus,vc:(gates[2]-neutral)*bus};
    });
    return {sector,phase,index:appliedIndex,magnitude,period,t1,t2,t0,segments,
      limited:appliedIndex<index,phasePeak:magnitude*bus};
  }
  function ifocCommands(torque,flux,rotorEstimate){
    const p=imParameters(driveDefaults), rotorL=p.ls[1]+p.lm;
    const id=flux/p.lm, iq=torque*rotorL/(1.5*p.pp*p.lm*flux);
    const tau=rotorL/(p.r[1]*rotorEstimate);
    return {id,iq,tau,slip:iq/(id*tau)};
  }
  function nearest(data,t){
    if(!data.length)return null;
    let low=0,high=data.length-1;
    while(high-low>1){const m=(low+high)>>1;if(data[m].t>t)high=m;else low=m;}
    return Math.abs(data[high].t-t)<Math.abs(data[low].t-t)?data[high]:data[low];
  }
  function interpolate(data,t,key){
    if(t<=data[0].t)return data[0][key];
    if(t>=data.at(-1).t)return data.at(-1)[key];
    let lo=0,hi=data.length-1;
    while(hi-lo>1){const m=(lo+hi)>>1;if(data[m].t>t)hi=m;else lo=m;}
    return data[lo][key]+(data[hi][key]-data[lo][key])*(t-data[lo].t)/(data[hi].t-data[lo].t);
  }
  function imModes(speed=0, leakageScale=1,frame="stationary"){
    const p=imParameters({xls:imDefaults.xls*leakageScale,xlr:imDefaults.xlr*leakageScale});
    const ls=p.ls[0]+p.lm,lr=p.ls[1]+p.lm,det=ls*lr-p.lm**2, wf=frame==="synchronous"?p.we:0;
    const a=[-p.rs*lr/det,wf],b=[p.rs*p.lm/det,0], c=[p.rr*p.lm/det,0],d=[-p.rr*ls/det,wf-speed*p.we];
    const tr=C.add(a,d), diff=C.sub(a,d);
    const disc=C.sqrt(C.add(C.mul(diff,diff),C.scale(C.mul(b,c),4)));
    return [C.scale(C.add(tr,disc),.5),C.scale(C.sub(tr,disc),.5)].sort((a,b)=>a[0]-b[0]);
  }
  function amplification(method,z){
    const one=[1,0];
    if(method==="euler")return C.add(one,z);
    if(method==="implicit")return C.div(one,C.sub(one,z));
    if(method==="trapezoid")return C.div(C.add(one,C.scale(z,.5)),C.sub(one,C.scale(z,.5)));
    const zz=C.mul(z,z),zzz=C.mul(z,zz),zzzz=C.mul(z,zzz);
    return C.add(C.add(C.add(C.add(one,z),C.scale(zz,.5)),C.scale(zzz,1/6)),C.scale(zzzz,1/24));
  }
  function numerical(config){
    const modes=imModes(config.speed,config.leakage,config.frame);
    const lambda=modes[config.mode??0], method=config.method, duration=config.duration??.22, h0=config.step/1000;
    const start=performance.now();
    let t=0,y=[1,0], h=h0, attempts=0, accepted=0, data=[{t,exact:1,computed:1,estimated:0}];
    while(t<duration-1e-10 && attempts<15000){
      h=Math.min(h,duration-t); attempts++;
      let hNext=h0, next;
      if(method==="adaptive"){
        const whole=C.mul(y,amplification("rk4",C.scale(lambda,h)));
        const half=amplification("rk4",C.scale(lambda,h/2));
        next=C.mul(C.mul(y,half),half);
        const err=C.abs(C.sub(next,whole))/15,tol=config.tol*(1+C.abs(next));
        hNext=clamp(.9*h*Math.pow(tol/Math.max(err,1e-16),.2),h*.16,Math.min(.08,4*h));
        if(err>tol&&h>1e-7){h=hNext;continue;}
      }else next=C.mul(y,amplification(method,C.scale(lambda,h)));
      y=next;t+=h;h=hNext;accepted++;
      const exact=Math.exp(lambda[0]*t)*Math.cos(lambda[1]*t);
      data.push({t,exact,computed:y[0],estimated:Math.abs(y[0]-exact)});
      if(C.abs(y)>1e8)break;
    }
    const elapsed=performance.now()-start;
    const truth=range(701,0,duration).map(t=>({t,exact:Math.exp(lambda[0]*t)*Math.cos(lambda[1]*t)}));
    return {modes,lambda,data,truth,steps:accepted,rejected:attempts-accepted,elapsed,diverged:C.abs(y)>1e8,
      rho:C.abs(amplification(method,C.scale(lambda,h0))),ratio:Math.abs(modes[0][0]/modes[1][0])};
  }
  root.Physics={TAU,BASE,RPM,clamp,angle,range,abc,qd,rms,imDefaults,smDefaults,blDefaults,driveDefaults,
    imParameters,imRun,imCurve,smAnalysis,smEquilibrium,smRun,smBoundary,blRun,svmPeriod,ifocCommands,nearest,interpolate,imModes,numerical};
})(globalThis);
