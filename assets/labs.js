(function(){
  "use strict";
  const P=window.Physics,V=window.Visuals,C=V.colors, COURSE=window.COURSE_TRACES||{};
  const el=(tag,cls)=>{const node=document.createElement(tag);if(cls)node.className=cls;return node;};
  const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const fmt=(v,n=2)=>V.fmt(v,n);
  const opts=(name,label,choices,wide=false)=>({name,label,choices,wide});
  const num=(name,label,min,max,step,wide=false)=>({name,label,min,max,step,wide});
  const poles=opts("poles","Number of poles",[[2,"2 poles"],[4,"4 poles"],[6,"6 poles"],[8,"8 poles"],[10,"10 poles"],[12,"12 poles"]]);
  const schemata={
    im:{
      labels:[["startup","No-load startup"],["reversal","Load reversal"],["voltage","Voltage step with saturation"],["step","Squirrel-cage load step"],["double","Double-cage startup"],["wound","Wound rotor with external resistance"]],
      common:[poles,opts("rotor","Rotor construction",[["single","Single squirrel cage"],["double","Double cage"],["wound","Wound rotor"]]),
        num("voltage","Supply (V line–line RMS)",500,3000,1),num("frequency","Supply frequency (Hz)",25,90,1),
        num("load","Load torque (N·m)",0,8000,10),num("rr","Referred rotor resistance (Ω)",.05,2,.001)],
      advanced:[num("external","External rotor resistance (Ω)",0,2,.01),num("inertia","Inertia (kg·m²)",.8,65,.01),num("saturation","Saturation blend (0–1)",0,1,.05),
        opts("frame","Display reference frame",[["synchronous","Synchronous"],["stationary","Stationary"],["rotor","Rotor"]],true)],
      note:"Rotor currents are stator-referred. Saturation blend 0 is linear and 1 uses the tabulated magnetization curve."
    },
    sm:{
      labels:[["fault","Terminal fault · 0.30 s"],["long","Terminal fault · 0.40 s"],["salient","Salient-pole generator"]],
      common:[poles,opts("geometry","Rotor construction",[["round","Round rotor"],["salient","Salient pole"]]),
        num("excitation","Field excitation (pu)",.5,3.5,.01),num("torque","Shaft torque (pu)",.08,2,.01),
        num("clear","Fault duration (s)",.02,.85,.001),num("inertia","Inertia constant H (s)",1,15,.1)],
      advanced:[num("voltage","Infinite-bus voltage (pu)",.7,1.25,.01),num("frequency","Base frequency (Hz)",40,80,1),
        num("xd","Direct-axis reactance (pu)",.65,3,.01),num("xq","Quadrature-axis reactance (pu)",.65,3,.01),
        num("xdp","Transient d-axis reactance (pu)",.20,1.8,.000001,true)],
      note:"835 MVA generator. The terminal fault begins at 1.00 s. Per-unit speed uses the mechanical synchronous base."
    },
    bldc:{
      labels:[["six","180° switched conduction"],["pair","120° switched conduction"],["avg","180° fundamental average"]],
      common:[opts("conduction","Conduction",[["180","180° · three legs"],["120","120° · phase pair"]]),opts("form","Representation",[["switched","Switched sectors"],["averaged","Fundamental average"]]),
        num("vdc","DC-link voltage (V)",22,65,.5),num("angle","Commutation advance (electrical °)",-30,50,1),
        num("load","Load at 1.00 s (N·m)",0,3,.05),poles],
      advanced:[],note:"The 120° switched model assumes ideal phase transfer. The sector average omits ripple and commutation overlap."
    }
  };
  function preset(kind,id){
    if(kind==="im"){
      const x={...P.imDefaults,frame:"synchronous"};
      if(id==="reversal")Object.assign(x,{scenario:"reversal",load:1980});
      if(id==="voltage")Object.assign(x,{scenario:"voltage",saturation:1});
      if(id==="step")Object.assign(x,{scenario:"step",load:1980});
      if(id==="double")x.rotor="double";
      if(id==="wound")Object.assign(x,{rotor:"wound",external:.38});
      return x;
    }
    if(kind==="sm"){
      const x={...P.smDefaults};
      if(id==="long")x.clear=.4;
      if(id==="salient")Object.assign(x,{geometry:"salient",xq:1.10,poles:8});
      return x;
    }
    return {...P.blDefaults,conduction:id==="pair"?120:180,form:id==="avg"?"averaged":"switched"};
  }
  function field(f, prefix){
    const id=prefix+"-"+f.name, label=el("label",f.wide?"span":"");label.htmlFor=id;label.textContent=f.label;
    const input=el(f.choices?"select":"input");input.id=id;input.name=f.name;
    if(f.choices)for(const [v,l] of f.choices)input.add(new Option(l,v));
    else Object.assign(input,{type:"number",min:f.min,max:f.max,step:f.step,required:true});
    label.append(input);return label;
  }
  function fieldValues(form,spec,base){
    const out={...base};
    [...spec.common,...spec.advanced].forEach(f=>{
      let v=form.elements[f.name].value;
      if(!f.choices||f.choices.every(([value])=>Number.isFinite(Number(value))))v=Number(v);
      out[f.name]=v;
    });
    return out;
  }
  function sourceTrace(kind,id){
    if(kind==="im"&&id==="reversal")return COURSE.imReversal||COURSE.reversal;
    if(kind==="im"&&id==="startup")return COURSE.im;
    if(kind==="sm"&&id==="fault")return COURSE.sm;
    return null;
  }
  const makeTrace=(ref)=>ref&&Array.from(ref.t||[],(t,i)=>({
    t,omega:ref.omega?.[i],degrees:Number.isFinite(ref.delta?.[i])?ref.delta[i]*180/Math.PI:NaN,
    torque:ref.torque?.[i],ia:ref.ia?.[i],rpm:ref.omega?.[i]*P.RPM
  }));
  const series=(name,points,y,color,x="t",dash=false)=>({name,points,y,color,x,dash});
  function csv(lines,filename){
    const a=el("a");a.download=filename;
    const url=URL.createObjectURL(new Blob([lines.join("\r\n")+"\r\n"],{type:"text/csv;charset=utf-8"}));
    a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
  }
  const updateStatus=(node,msg,error=false)=>{node.textContent=msg;node.dataset.error=error;};
  const amplitude=(values,key)=>Math.max(...values.map(v=>v[key]));
  function errorAgainst(data,reference,key){
    const eligible=reference.filter(x=>x.t>=data[0].t&&x.t<=data.at(-1).t&&Number.isFinite(x[key]));
    return {n:eligible.length,rmse:eligible.length?P.rms(eligible.map(x=>P.interpolate(data,x.t,key)-x[key])):NaN};
  }
  function mountMachine(host,kind){
    const spec=schemata[kind], controls=el("form","panel controls"),
      grid=el("div","labgrid"),view=el("div","labview"),
      chartGrid=el("div","chart-grid"),status=el("p","status");
    status.setAttribute("role","status");status.setAttribute("aria-live","polite");
    controls.innerHTML='<h3>Experiment settings</h3><div class="control-grid primary"></div>';
    controls.querySelector(".primary").append(field(opts("preset","Preset",spec.labels,true),kind));
    spec.common.forEach(f=>controls.querySelector(".primary").append(field(f,kind)));
    if(spec.advanced.length){
      const dt=el("details");dt.innerHTML="<summary>Advanced parameters</summary>";
      const fields=el("div","control-grid");spec.advanced.forEach(f=>fields.append(field(f,kind)));dt.append(fields);controls.append(dt);
    }
    controls.insertAdjacentHTML("beforeend",'<button type="submit" class="btn" data-action="run">Run simulation</button><div class="actions"><button type="button" class="btn secondary" data-action="pin">Pin baseline</button><button type="button" class="btn secondary" data-action="reset">Reset</button></div><p>'+spec.note+'</p>');
    if(kind==="sm")controls.insertAdjacentHTML("beforeend",'<button type="button" class="btn secondary" data-action="boundary">Find clearing boundary</button>');
    const machineView=el("div","panel machine-view");
    const canvas=el("canvas","machine-canvas");
    canvas.setAttribute("role","img");canvas.setAttribute("aria-label","Animated "+kind+" machine cross-section. Live numeric values are listed beside the drawing.");
    const read=el("div","view-readout");
    const mechanicalKey=kind==="im"?'<span style="--key:#315bbe">Rotor axis</span>':kind==="sm"?'<span style="--key:#315bbe">Bus reference</span><span style="--key:#a77620">Damper bars</span>':"";
    read.innerHTML='<h3>Machine State</h3><dl class="readouts"></dl><div class="machine-key"><span style="--key:#bc571e">Phase A</span><span style="--key:#096b63">Phase B</span><span style="--key:#315bbe">Phase C</span>'+mechanicalKey+'</div>';
    machineView.append(canvas,read);
    const playback=el("div","panel playback");
    playback.innerHTML='<button class="btn secondary" type="button">Play</button><input type="range" aria-label="Simulation time" min="0" max="2.5" step="0.0005" value="0"><output>0.000 s</output><button class="btn secondary" type="button" data-action="csv">CSV</button>';
    view.append(machineView,playback);
    grid.append(controls,view);host.append(grid,status,chartGrid);
    const machine=V.machine(canvas,kind), slider=playback.querySelector("input"), play=playback.querySelector("button");
    const values=read.querySelector("dl"),timeOut=playback.querySelector("output");
    const labels=kind==="im"?["Shaft speed","Rotor electrical speed","Mechanical angle","Electrical rotor angle","Slip","Electromagnetic torque","Rotor current magnitude"]:
      kind==="sm"?["Shaft speed","Rotor electrical speed","Mechanical angle","Electrical rotor angle","Electrical load angle","Generator torque","Damper current norm"]:
      ["Shaft speed","Rotor electrical speed","Mechanical angle","Electrical rotor angle","Hall sector","Electromagnetic torque","Phase A current"];
    labels.forEach(title=>{const item=el("div");const dt=el("dt"),dd=el("dd");dt.textContent=title;item.append(dt,dd);values.append(item);});
    const cells=Array.from(values.querySelectorAll("dd"));
    let result, active, baseline=null, charts=[], time=0, playing=false, frame=0, last=0, pending=0;
    const keys=Object.keys(preset(kind,spec.labels[0][0]));
    const loadPreset=id=>{
      const p=preset(kind,id);
      for(const key of keys)if(controls.elements[key]&&p[key]!==undefined)controls.elements[key].value=p[key];
    };
    const markerTime=(x,label)=>({x,label,color:C.gray});
    const chart=(spec)=>charts.push({handler:V.chart(chartGrid,spec),time:spec.xLabel==="Time (s)"});
    function clearCharts(){charts.forEach(c=>c.handler.dispose());charts=[];chartGrid.replaceChildren();}
    function timeChart(title,y,items,labelsAt=[],extra={}){
      chart({title,xLabel:"Time (s)",yLabel:y,series:items,cursor:time,markers:labelsAt,onSeek:seek,...extra});
    }
    function normalizedBaseline(key){
      return baseline&&baseline.length&&baseline.some(x=>Number.isFinite(x[key])) ?
        [series("Pinned baseline",baseline,key,C.violet,"t",true)]:[];
    }
    function seek(x){
      if(!result)return;
      const data=result.data;
      time=P.clamp(x,data[0].t,data.at(-1).t);
      slider.value=time;timeOut.value=time.toFixed(3)+" s";
      const d=P.nearest(data,time);
      machine.render(d,result.p);
      const eqAngles=((d.thetaR??d.theta??0)*180/Math.PI%360+360)%360;
      const mechanicalAngle=((d.thetaM??0)*180/Math.PI%360+360)%360;
      const common=[fmt(d.rpm,1)+" rpm",fmt(d.rpm/P.RPM*result.p.poles/2,1)+" rad/s",
        fmt(mechanicalAngle,1)+"°",fmt(eqAngles,1)+"°"];
      const vals=kind==="im"?[...common,fmt(100*d.slip,2)+"%",fmt(d.torque,0)+" N·m",fmt(d.rotorCurrent,1)+" A"]:
        kind==="sm"?[...common,fmt(d.degrees,1)+"°",fmt(d.torque,3)+" pu",fmt(d.damper,3)+" pu"]:
        [...common,String(d.sector),fmt(d.torque,2)+" N·m",fmt(d.ia,1)+" A"];
      cells.forEach((c,i)=>{c.textContent=vals[i];});
      charts.forEach(c=>{if(c.time)c.handler.setCursor(time);});
    }
    function tick(stamp){
      if(!playing)return;
      if(last===0)last=stamp;
      if(stamp-last>=30){
        const next=time+(stamp-last)/1000*.55;last=stamp;
        seek(next);
        if(time>=result.data.at(-1).t){stop();return;}
      }
      frame=requestAnimationFrame(tick);
    }
    function stop(){playing=false;last=0;cancelAnimationFrame(frame);play.textContent="Play";}
    play.onclick=()=>{
      if(!result)return;
      if(playing){stop();return;}
      if(time>=result.data.at(-1).t)seek(0);
      playing=true;play.textContent="Pause";frame=requestAnimationFrame(tick);
    };
    slider.oninput=()=>{stop();seek(Number(slider.value));};
    function live(ref,key){return ref?.some(x=>Number.isFinite(x[key]))?[series("Simulink reference",ref,key,C.red,"t",true)]:[];}
    function render(){
      clearCharts();
      const data=result.data, refInfo=sourceTrace(kind,controls.elements.preset.value), ref=makeTrace(refInfo);
      if(kind==="im"){
        const markers=active.scenario==="reversal"?[markerTime(.1,"Apply load"),markerTime(.6,"Reverse load")]:
          active.scenario==="step"?[markerTime(.8,"Load step")]:active.scenario==="voltage"?[markerTime(3.5,"70% → 105% voltage")]:[];
        const curve=P.imCurve(active), x="rpm";
        const peak=curve.filter(p=>p.slip>=0).reduce((a,b)=>b.torque>a.torque?b:a);
        const start=curve.find(x=>Math.abs(x.slip-1)<1e-8);
        chart({title:"Torque–speed characteristic",xLabel:"Mechanical speed (rpm)",yLabel:"Torque (N·m)",wide:true,
          series:[series("Steady equivalent circuit",curve,"torque",C.teal,x)],
          markers:[{x:result.p.sync*P.RPM,label:"Synchronism"},{x:peak.rpm,label:"Breakdown",color:C.orange}],
          caption:"Starting torque "+fmt(start?.torque,0)+" N·m. Breakdown torque "+fmt(peak.torque,0)+" N·m at "+fmt(peak.rpm,0)+" rpm. Saturation uses the operating-point secant."});
        timeChart("Mechanical speed","Speed (rpm)",[series("Browser model",data,"rpm",C.blue),...live(ref,"rpm"),...normalizedBaseline("rpm")],markers);
        timeChart("Electromagnetic torque","Torque (N·m)",[series("Browser torque",data,"torque",C.teal),series("Load torque",data,"load",C.orange,"t",true),...live(ref,"torque"),...normalizedBaseline("torque")],markers);
        timeChart("Stator phase currents","Current (A)",[
          series("Phase A",data,"ia",C.orange),series("Phase B",data,"ib",C.teal),series("Phase C",data,"ic",C.blue),...live(ref,"ia")],markers);
        const q=active.frame==="synchronous"?"iq":active.frame+"Q",d=active.frame==="synchronous"?"id":active.frame+"D";
        timeChart("Stator qd currents in the "+active.frame+" frame","Current (A)",[series("q axis",data,q,C.teal),series("d axis",data,d,C.blue)],markers,
          {caption:"Torque and reconstructed phase currents are invariant under reference-frame rotation."});
        if(active.scenario==="voltage")timeChart("Flux and the voltage step","Flux linkage (Wb·turn)",[series("Air-gap flux magnitude",data,"flux",C.teal)],markers);
        const e=ref?errorAgainst(data,ref,"omega"):null;
        updateStatus(status,"Synchronous speed "+fmt(result.p.sync*P.RPM,0)+" rpm. "+(e&&e.n?
          "Speed RMSE "+fmt(e.rmse,3)+" rad/s against "+e.n+" Simulink samples.":""));
      }else if(kind==="sm"){
        const a=result, deg=x=>x*180/Math.PI, marks=[{x:deg(a.initial),label:"SSTAC equilibrium"}];
        const clearingAngle=a.clearing.delta, shadeUntil=Math.min(Math.PI,Math.max(a.initial,clearingAngle));
        const up=[[deg(a.initial),0],[deg(shadeUntil),0],[deg(shadeUntil),a.p.torque],[deg(a.initial),a.p.torque]];
        const down=Number.isFinite(a.unstable)&&shadeUntil<a.unstable?
          [[deg(shadeUntil),a.p.torque],...P.range(101,shadeUntil,a.unstable).map(x=>[deg(x),Math.max(a.p.torque,a.transient(x))]),[deg(a.unstable),a.p.torque]]:[];
        if(a.critical!==null)marks.push({x:deg(a.critical),label:"Equal-area critical",color:C.orange});
        marks.push({x:deg(clearingAngle),label:"Simulated clearing",color:C.blue});
        if(a.unstable!==undefined)marks.push({x:deg(a.unstable),label:"Unstable",color:C.violet});
        chart({title:"Steady-state and approximate transient torque–angle curves",xLabel:"Rotor angle (electrical °)",yLabel:"Torque (pu)",wide:true,
          series:[series("SSTAC",a.curve,"sstac",C.teal,"deg"),series("ATTAC",a.curve,"attac",C.blue,"deg"),
            series("Applied torque",a.curve,"tm",C.orange,"deg",true)],
          markers:marks,shades:[{points:up,color:"#efb54b55"},{points:down,color:"#68be9770"}],
          caption:"Amber denotes fault acceleration. Green denotes available ATTAC deceleration. The critical angle satisfies the equal-area criterion."});
        const markers=[markerTime(1,"Fault starts"),markerTime(1+active.clear,"Voltage restored")];
        timeChart("Rotor angle and first swing","Angle (electrical °)",[series("Six-flux model",data,"degrees",C.blue),...live(ref,"degrees"),...normalizedBaseline("degrees")],markers);
        timeChart("Mechanical speed","Speed (pu)",[series("Six-flux model",data,"omega",C.blue),...live(ref,"omega"),...normalizedBaseline("omega")],markers);
        timeChart("Electromagnetic torque","Torque (pu)",[series("Six-flux model",data,"torque",C.teal),...live(ref,"torque")],markers);
        timeChart("Rotor circuit response","Current (pu)",[series("Field winding",data,"field",C.teal),series("Damper norm",data,"damper",C.orange,"t",true)],markers);
        const er=ref?errorAgainst(data,ref,"degrees"):null;
        updateStatus(status,(a.time!==null?"ATTAC limit "+fmt(a.time,4)+" s at "+fmt(deg(a.critical),2)+"°. ":"Equal-area limit unavailable. ")+
          "Simulated clearing "+fmt(active.clear,3)+" s at "+fmt(deg(a.clearing.delta),2)+"°. "+
          (a.lost?"Pole slip detected. ":"No pole slip in the first-swing window. ")+
          (er&&er.n?"Rotor-angle RMSE "+fmt(er.rmse,5)+"° against "+er.n+" Simulink samples.":""));
      }else{
        const mark=[markerTime(1,"Load applied")];
        timeChart("Motor speed","Speed (rpm)",[series("Rotor",data,"rpm",C.blue),...normalizedBaseline("rpm")],mark);
        timeChart("Torque and load","Torque (N·m)",[series("Electromagnetic",data,"torque",C.teal),series("Shaft load",data,"load",C.orange,"t",true),...normalizedBaseline("torque")],mark);
        timeChart("Commutation detail","Voltage (V)",[series("Phase A voltage",data,"va",C.orange),series("Back EMF",data,"ea",C.blue,"t",true)],mark,
          {xRange:[1.03,1.09],caption:"Post-step voltage detail."});
        timeChart("Phase-current detail","Current (A)",[series("Phase A",data,"ia",C.orange),series("Phase B",data,"ib",C.teal),series("Phase C",data,"ic",C.blue)],mark,{xRange:[1.03,1.09]});
        timeChart("Inverter DC-link current","Current (A)",[series("Lossless input-current estimate",data,"idc",C.teal)],mark);
        updateStatus(status,active.conduction+"° "+active.form+" model. Final speed "+fmt(data.at(-1).rpm,0)+" rpm.");
      }
      slider.max=data.at(-1).t;seek(time);
    }
    function run(){
      stop();
      if(!controls.reportValidity())return;
      try{
        active=fieldValues(controls,spec,preset(kind,controls.elements.preset.value));
        result=kind==="im"?P.imRun(active):kind==="sm"?P.smRun(active):P.blRun(active);
        time=0;render();
      }catch(error){updateStatus(status,error.message,true);}
    }
    controls.onsubmit=ev=>{ev.preventDefault();run();};
    controls.onchange=ev=>{
      if(ev.target.name==="preset"){loadPreset(ev.target.value);run();return;}
      if(kind==="sm"&&ev.target.name==="geometry"){
        if(ev.target.value==="salient")controls.elements.xq.value="1.10";
        else controls.elements.xq.value=controls.elements.xd.value;
      }else if(kind==="sm"&&ev.target.name==="xd"&&controls.elements.geometry.value==="round"){
        controls.elements.xq.value=controls.elements.xd.value;
      }
      clearTimeout(pending);pending=setTimeout(run,130);
    };
    controls.querySelector("[data-action=pin]").onclick=ev=>{
      if(!result)return;
      baseline=baseline?null:result.data;
      ev.currentTarget.textContent=baseline?"Clear baseline":"Pin baseline";render();
    };
    controls.querySelector("[data-action=reset]").onclick=()=>{
      controls.elements.preset.value=spec.labels[0][0];baseline=null;
      controls.querySelector("[data-action=pin]").textContent="Pin baseline";loadPreset(spec.labels[0][0]);run();
    };
    if(kind==="sm"){
      const button=controls.querySelector("[data-action=boundary]");
      button.onclick=()=>{
        if(!controls.reportValidity())return;
        stop();button.disabled=true;
        const params=fieldValues(controls,spec,preset(kind,controls.elements.preset.value));
        updateStatus(status,"Estimating the clearing-time boundary…");
        setTimeout(()=>{
          try{
            const boundary=P.smBoundary(params);
            if(!boundary){updateStatus(status,"No pole-slip boundary was found between 0.02 and 0.85 s.");return;}
            const a=P.smAnalysis(params),deg=x=>x*180/Math.PI;
            updateStatus(status,"Full-order clearing bracket "+fmt(boundary.lo,4)+"–"+fmt(boundary.hi,4)+" s. "+
              (a.time===null?"Equal-area boundary unavailable.":"ATTAC predicts "+fmt(a.time,4)+" s and "+fmt(deg(a.critical),2)+"°.")+
              " Pole-slip criterion: rotor angle above 216° within 8 s.");
          }catch(e){updateStatus(status,e.message,true);}
          finally{button.disabled=false;}
        },20);
      };
    }
    playback.querySelector("[data-action=csv]").onclick=()=>{
      if(!result)return;
      const map=kind==="im"?[["t","time_s"],["rpm","speed_rpm"],["torque","torque_Nm"],["ia","phase_a_A"],["ib","phase_b_A"],["ic","phase_c_A"],["slip","slip_fraction"],["thetaR","rotor_electrical_rad"]]:
        kind==="sm"?[["t","time_s"],["degrees","electrical_angle_deg"],["omega","speed_pu"],["torque","torque_pu"],["field","field_current_pu"],["damper","damper_current_norm_pu"]]:
        [["t","time_s"],["rpm","speed_rpm"],["torque","torque_Nm"],["ia","phase_a_A"],["ib","phase_b_A"],["ic","phase_c_A"],["va","phase_a_V"],["idc","dc_current_A"],["sector","hall_sector"]];
      csv([map.map(v=>v[1]).join(","),...result.data.map(r=>map.map(v=>r[v[0]]).join(","))],kind+"-experiment.csv");
    };
    controls.elements.preset.value=spec.labels[0][0];loadPreset(spec.labels[0][0]);run();
  }
  function mountDrive(host){
    const form=el("form","panel controls drive-controls"), charts=el("div","chart-grid"),status=el("p","status");
    status.setAttribute("role","status");
    form.innerHTML='<div class="control-grid"></div><button data-action="run" class="btn" type="submit">Compare controllers</button>';
    const fields=[num("bus","DC-link voltage (V)",350,1400,.1),num("speed","Final command (rad/s)",125,250,1),
      opts("slew","Command slew limit",[[0,"Unrestricted"],[50,"50 rad/s²"],[100,"100 rad/s²"]]),
      num("load","Compressor torque scale",.4,1.4,.05),num("estimate","Estimated / actual rotor R (%)",50,180,1)];
    for(const f of fields)form.querySelector(".control-grid").append(field(f,"drive"));
    Object.entries({bus:910.8,speed:200,slew:0,load:1,estimate:100}).forEach(([k,v])=>form.elements[k].value=v);
    host.append(form,status,charts);
    let list=[];
    function run(){
      if(!form.reportValidity())return;
      const {bus,speed,slew,load,estimate}=Object.fromEntries(new FormData(form));
      const ramp=Number(slew), end=Number(speed), vdc=Number(bus);
      const reference=t=>ramp===0 ? (t<3 ? 100 : end) : Math.min(100,ramp*t)+Math.min(end-100,ramp*Math.max(0,t-3));
      const options={vdc,load:Number(load),rotorEstimate:Number(estimate)/100,reference,duration:6,points:1450};
      let v,i;
      try{
        v=P.imRun(P.driveDefaults,{...options,drive:"vhz"}).data;
        i=P.imRun(P.driveDefaults,{...options,drive:"ifoc"}).data;
      }catch(error){updateStatus(status,error.message,true);return;}
      list.forEach(x=>x.dispose());list=[];charts.replaceChildren();
      const s=(label,y,points,color,dash)=>series(label,points,y,color,"t",dash);
      const add=(title,y,ss,more={})=>list.push(V.chart(charts,{title,xLabel:"Time (s)",yLabel:y,series:ss,
        markers:[{x:3,label:"Speed step"}],...more}));
      add("Shaft speed","Speed (rad/s)",[s("Applied command","speedRef",v,C.gray,true),s("Scalar V/Hz","omega",v,C.teal),s("Indirect FOC","omega",i,C.blue,true)]);
      add("Electromagnetic torque","Torque (N·m)",[s("Scalar V/Hz","torque",v,C.teal),s("Indirect FOC","torque",i,C.blue,true)]);
      add("IFOC rotor flux","Flux (Wb)",[s("d-axis flux","rotorFluxD",i,C.teal),s("q-axis flux","rotorFluxQ",i,C.orange,true)],
        {caption:"Ideal orientation puts all rotor flux on the d axis. A rotor resistance error tilts the flux away from it."});
      const ceiling=[{t:0,v:vdc/Math.sqrt(3)},{t:6,v:vdc/Math.sqrt(3)}];
      add("IFOC voltage headroom","Voltage (V peak)",[s("Requested","voltageRequest",i,C.orange,true),s("Applied","voltagePeak",i,C.blue),s("Linear SVM limit","v",ceiling,C.gray,true)]);
      updateStatus(status,"At 6 s, shaft speed is "+fmt(v.at(-1).omega,1)+" rad/s under V/Hz and "+fmt(i.at(-1).omega,1)+" rad/s under IFOC.");
    }
    form.onsubmit=e=>{e.preventDefault();run();};form.onchange=()=>run();run();
  }
  function mountSvm(host){
    const form=el("form","panel controls"), plot=el("figure","panel vector-panel"), display=el("canvas","vector-canvas");
    const chartHost=el("div","chart-grid"), status=el("p","status"), grid=el("div","method-grid"), caption=el("figcaption");
    display.setAttribute("role","img");display.setAttribute("aria-label","Six inverter vectors, active sector, and averaged voltage command");
    status.setAttribute("role","status");
    caption.textContent="Vector radius is normalized to the DC-link voltage. The dashed circle marks the radial linear limit.";
    const draw=V.spaceVector(display);
    form.innerHTML='<h3>SVM settings</h3><div class="control-grid"></div><button class="btn" data-action="run" type="submit">Update switching period</button>';
    const fields=[num("angle","Vector angle (°)",0,360,1),num("index","Requested index d",0,1.4,.001),
      num("bus","DC-link voltage (V)",350,1400,.1),opts("ratio","Carrier ratio",[[30,"30 · 1.8 kHz"],[50,"50 · 3.0 kHz"]])];
    fields.forEach(f=>form.querySelector(".control-grid").append(field(f,"svm")));
    Object.entries({angle:20,index:.875,bus:910.8,ratio:30}).forEach(([k,v])=>form.elements[k].value=v);
    plot.append(display,caption);grid.append(form,plot);host.append(grid,status,chartHost);
    let charts=[];
    function update(){
      if(!form.reportValidity())return;
      const v=Object.fromEntries(new FormData(form));
      const pwm=P.svmPeriod({degrees:Number(v.angle),index:Number(v.index),bus:Number(v.bus),ratio:Number(v.ratio)});
      draw(pwm);
      updateStatus(status,"Sector "+(pwm.sector+1)+" · T₁ "+fmt(pwm.t1,1)+" µs · T₂ "+fmt(pwm.t2,1)+" µs · T₀ "+fmt(pwm.t0,1)+
        " µs · Applied phase peak "+fmt(pwm.phasePeak,1)+" V"+(pwm.limited?" · Command limited to the linear range.":"."));
      charts.forEach(c=>c.dispose());chartHost.replaceChildren();
      const values=pwm.segments.filter(x=>x.end>x.start).flatMap(segment=>[segment.start,segment.end].map(t=>({
        t,va:segment.va,vb:segment.vb,vc:segment.vc,ga:4+segment.gates[0],gb:2+segment.gates[1],gc:segment.gates[2]
      })));
      const add=(title,yLabel,series,caption,yRange)=>V.chart(chartHost,{title,yLabel,xLabel:"Time within PWM period (µs)",
        xRange:[0,pwm.period],series,caption,yRange});
      charts=[
        add("Inverter gate sequence","Leg state (offset)",[series("A",values,"ga",C.orange),series("B",values,"gb",C.teal),series("C",values,"gc",C.blue)],
        "Traces are vertically offset. The lower state for each leg is 0 and the upper state is 1.",[-.3,5.4]),
        add("Switched phase voltages","Voltage (V)",[series("Phase A",values,"va",C.orange),series("Phase B",values,"vb",C.teal),series("Phase C",values,"vc",C.blue)],
        "Phase-to-neutral voltages after subtracting the mean of the three pole voltages.")
      ];
    }
    form.onsubmit=e=>{e.preventDefault();update();};form.onchange=update;update();
  }
  function mountIfocCommands(host){
    const form=el("form","panel controls drive-controls"), output=el("p","status");
    output.setAttribute("role","status");
    form.innerHTML='<div class="control-grid"></div><button class="btn" data-action="run" type="submit">Compute current commands</button>';
    const fields=[num("torque","Torque reference (N·m)",-250,250,1),num("flux","Rotor flux reference (Wb)",.3,1.1,.000001),
      num("estimate","Estimated / actual rotor R (%)",50,180,1)];
    fields.forEach(f=>form.querySelector(".control-grid").append(field(f,"ifoc")));
    Object.entries({torque:150,flux:.946711,estimate:100}).forEach(([k,v])=>form.elements[k].value=v);
    host.append(form,output);
    function update(){
      if(!form.reportValidity())return;
      const {torque,flux,estimate}=Object.fromEntries(new FormData(form));
      const x=P.ifocCommands(Number(torque),Number(flux),Number(estimate)/100);
      updateStatus(output,"i_d* = "+fmt(x.id,2)+" A · i_q* = "+fmt(x.iq,2)+" A · Electrical slip = "+fmt(x.slip,2)+" rad/s · Estimated τ_r = "+fmt(x.tau,4)+" s");
    }
    form.onsubmit=e=>{e.preventDefault();update();};form.onchange=update;update();
  }
  function mountDriveTrace(host){
    const cases=window.DRIVE_TRACES;
    const form=el("form","panel controls trace-controls"), charts=el("div","chart-grid");
    const signals={
      speed:["Rotor speed","Speed (rad/s)","Commands start at 0 s and change at 3 s."],
      current:["Phase A current peak","Current (A)","The peak magnitude within each 15 ms bin preserves short transient peaks."],
      torque:["Electromagnetic torque","Torque (N·m)","The traces show the measured torque for the same compressor load."],
      dc:["Filtered DC current","Current (A)","The original Simulink traces include filtering on the DC side."]
    };
    form.append(field(opts("signal","Recorded signal",Object.entries(signals).map(([k,v])=>[k,v[0]])),"drive-trace"));
    host.append(form,charts);
    let chart;
    function draw(){
      const key=form.elements.signal.value, [title,yLabel,caption]=signals[key];
      const samples=(x,k)=>x.time.map((t,i)=>({t,value:x[k][i]}));
      const curves=[series("Unrestricted command",samples(cases.unrestricted,key),"value",C.blue),
        series("50 rad/s² slew limit",samples(cases.limited,key),"value",C.teal,"t",true)];
      if(key==="speed")curves.push(series("Applied ramp command",samples(cases.limited,"command"),"value",C.gray,"t",true));
      chart?.dispose();charts.replaceChildren();
      chart=V.chart(charts,{title,xLabel:"Time (s)",yLabel,caption,wide:true,series:curves,markers:[{x:3,label:"Speed step"}]});
    }
    form.onsubmit=e=>e.preventDefault();form.onchange=draw;draw();
  }
  function mountNumerical(host){
    const form=el("form","panel controls"), chart=el("div","chart-grid"), grid=el("div","method-grid"), status=el("p","status"), table=el("div","table-wrap");
    status.setAttribute("role","status");
    form.innerHTML='<h3>Solver Settings</h3><div class="control-grid"></div><button class="btn" data-action="run" type="submit">Run comparison</button><div class="actions"><button type="button" class="btn secondary" data-example="diverge">Numerical instability</button><button type="button" class="btn secondary" data-example="damp">Numerical damping</button></div>';
    const fs=[opts("method","Integrator",[["euler","Explicit Euler"],["rk4","Classical RK4"],["adaptive","Adaptive RK4, step doubling"],["implicit","Backward Euler"],["trapezoid","Implicit trapezoid"]],true),
      opts("frame","Linearization frame",[["synchronous","Synchronous"],["stationary","Stationary"]],true),
      num("speed","Rotor speed (pu)",0,1.15,.01),num("leakage","Leakage scale",.08,2,.01),num("step","Step or initial step (ms)",.01,45,.01),
      num("tol","Adaptive tolerance",.000001,.05,.000001),opts("mode","Eigenmode",[[0,"Fast mode"],[1,"Slow mode"]],true)];
    fs.forEach(f=>form.querySelector(".control-grid").append(field(f,"numerical")));
    grid.append(form,chart);host.append(grid,status,table);
    let list=[];
    function set(example){
      const x=example==="diverge"?{method:"euler",frame:"synchronous",speed:0,leakage:.22,step:5,tol:.00005,mode:0}:
        {method:"implicit",frame:"synchronous",speed:0,leakage:1,step:18,tol:.00005,mode:1};
      Object.entries(x).forEach(([k,v])=>form.elements[k].value=v);
    }
    function run(){
      if(!form.reportValidity())return;
      const conf={method:form.elements.method.value,frame:form.elements.frame.value};
      ["speed","leakage","step","tol","mode"].forEach(k=>conf[k]=Number(form.elements[k].value));
      const r=P.numerical(conf), limit=Math.max(1.25,Math.min(12,amplitude(r.data.map(q=>({abs:Math.abs(q.computed)})),"abs")))*1.08;
      list.forEach(x=>x.dispose());list=[];chart.replaceChildren();
      list.push(V.chart(chart,{title:"Simulated eigenmode",xLabel:"Time (s)",yLabel:"Normalized real response",wide:true,yRange:[-limit,limit],
        series:[series("Analytical solution",r.truth,"exact",C.teal),series("Numerical solution",r.data,"computed",C.orange,"t",true)],
        caption:"Numerical values are plotted at accepted integration steps."}));
      const last=r.data.at(-1);
      updateStatus(status,"Initial-step amplification |R(hλ)| "+fmt(r.rho,3)+". "+r.steps+" accepted steps, "+r.rejected+
        " rejected. Final absolute error "+fmt(last.estimated,5)+". Solver time "+fmt(r.elapsed,2)+" ms."+
        (r.diverged?" The numerical amplitude exceeded 10⁸ and integration stopped.":""));
      table.innerHTML='<table><thead><tr><th>Mode</th><th>Real λ (s⁻¹)</th><th>Imaginary λ (rad/s)</th><th>Decay time (ms)</th></tr></thead><tbody>'+
        r.modes.map((m,i)=>'<tr><td>'+(i===0?"Fast":"Slow")+'</td><td>'+fmt(m[0],3)+'</td><td>±'+fmt(Math.abs(m[1]),3)+'</td><td>'+fmt(1000/Math.abs(m[0]),3)+'</td></tr>').join("")+
        '</tbody></table><p class="source-note">Fast-to-slow decay-rate ratio '+fmt(r.ratio,2)+'. Rotor speed is fixed. Adaptive RK4 uses step doubling and a local error tolerance.</p>';
    }
    form.querySelectorAll("[data-example]").forEach(b=>b.onclick=()=>{set(b.dataset.example);run();});
    form.onsubmit=e=>{e.preventDefault();run();};form.onchange=()=>run();set("diverge");run();
  }
  function mountFit(host){
    const grid=el("div","method-grid"), form=el("form","panel controls"), plots=el("div","chart-grid"), status=el("p","status"), table=el("div","table-wrap");
    status.setAttribute("role","status");
    form.innerHTML='<h3>Parameter Estimation</h3><div class="control-grid"></div><button class="btn" data-action="run" type="submit">Fit parameters</button><p>Estimation uses the first 65% of samples. Validation uses the remainder.</p>';
    const fs=[opts("fit","Parameters",[["rr","Rotor resistance"],["leak","Rotor leakage"],["inertia","Shaft inertia"],["both","Rotor resistance and inertia"]],true),
      opts("signals","Measured channels",[["speed","Mechanical speed only"],["combined","Speed and phase A current"]],true)];
    fs.forEach(f=>form.querySelector(".control-grid").append(field(f,"fit")));
    form.elements.fit.value="both";
    grid.append(form,plots);host.append(grid,status,table);
    const ref=makeTrace(COURSE.im);
    if(!ref?.length){updateStatus(status,"The startup reference trace is unavailable.",true);form.querySelector("button").disabled=true;return;}
    const trainCut=ref.at(-1).t*.65, options={duration:ref.at(-1).t,step:.00050,points:1600};
    const probe=ref.filter((d,i)=>i%Math.max(1,Math.ceil(ref.length/330))===0),
      train=probe.filter(d=>d.t<=trainCut),hold=probe.filter(d=>d.t>trainCut);
    let list=[];
    function compute(config,points,combined){
      const data=P.imRun(config,options).data;
      const res=points.map(y=>(P.interpolate(data,y.t,"omega")-y.omega)/188.5);
      if(combined)res.push(...points.map(y=>(P.interpolate(data,y.t,"ia")-y.ia)/350));
      return {data,cost:P.rms(res)};
    }
    function fit(){
      const mode=form.elements.fit.value;
      const combined=form.elements.signals.value==="combined";
      const ks=mode==="both"?["rr","inertia"]:[mode==="leak"?"xlr":mode], cfg={...P.imDefaults};
      const loss=x=>compute(x,train,combined).cost;
      const base={rr:.187,inertia:11.06,xlr:1.206}, scales=[.72,.90,1.06,1.25];
      let best={...cfg}, min=Infinity;
      const seeds=ks.reduce((candidates,k)=>candidates.flatMap(candidate=>
        scales.map(scale=>({...candidate,[k]:scale*base[k]}))),[{...cfg}]);
      for(const seed of seeds){
        const cost=loss(seed);if(cost<min){best=seed;min=cost;}
      }
      for(let tick=0;tick<15;tick++){
        for(const k of ks){
          const step=base[k]*.32*Math.pow(.70,tick);
          for(const sign of [-1,1]){
            const trial={...best,[k]:P.clamp(best[k]+sign*step,base[k]*.35,base[k]*2.1)};
            const cost=loss(trial);if(cost<min){best=trial;min=cost;}
          }
        }
      }
      const trained=compute(best,train,combined), testing=compute(best,hold,combined), data=trained.data.map(d=>({...d,e:NaN}));
      const residual=probe.map(d=>({t:d.t,e:P.interpolate(data,d.t,"omega")-d.omega}));
      const marker=[{x:trainCut,label:"Hold-out begins"}];
      list.forEach(x=>x.dispose());list=[];plots.replaceChildren();
      const add=(title,y,ss)=>list.push(V.chart(plots,{title,xLabel:"Time (s)",yLabel:y,series:ss,markers:marker,wide:true}));
      add("Startup fit","Speed (rad/s)",[series("Original Simulink",ref,"omega",C.red,"t",true),series("Fitted browser plant",data,"omega",C.teal)]);
      add("Speed residual","Error (rad/s)",[series("Prediction minus reference",residual,"e",C.orange)]);
      if(combined)add("Phase A fit","Current (A)",[series("Original Simulink",ref,"ia",C.red,"t",true),series("Fitted browser plant",data,"ia",C.teal)]);
      const sensitivities=["rr","xlr","inertia"].map(k=>[k,loss({...best,[k]:best[k]*1.1})-min]);
      const scaled=ks.includes("rr")&&ks.includes("inertia")?{...best,rr:best.rr*1.06,inertia:best.inertia*1.06}:null;
      const label={rr:"Rotor resistance (Ω)",xlr:"Rotor leakage reactance (Ω at 60 Hz)",inertia:"Inertia (kg·m²)"};
      table.innerHTML='<table><thead><tr><th>Parameter</th><th>Used in fit</th><th>Change in normalized training error at +10%</th></tr></thead><tbody>'+
        sensitivities.map(([k,s])=>'<tr><td>'+label[k]+'</td><td>'+fmt(best[k],5)+(ks.includes(k)?" · estimated":" · fixed")+
        '</td><td>'+fmt(s,6)+'</td></tr>').join("")+'</tbody></table><p class="source-note">'+
        (scaled?"Increasing both resistance and inertia by 6% gives training RMSE "+fmt(loss(scaled),6)+
        ". Similar errors indicate a parameter trade-off.":"Smaller error changes indicate lower local parameter sensitivity.")+'</p>';
      updateStatus(status,"Normalized training RMSE "+fmt(trained.cost,6)+" · held-out RMSE "+fmt(testing.cost,6)+
        ". Speed is scaled by 188.5 rad/s"+(combined?" and phase current by 350 A.":"."));
    }
    function start(){
      updateStatus(status,"Estimating parameters…");form.querySelector("button").disabled=true;
      setTimeout(()=>{try{fit();}catch(e){updateStatus(status,e.message,true);}finally{form.querySelector("button").disabled=false;}},15);
    }
    form.onsubmit=e=>{e.preventDefault();start();};form.onchange=()=>start();start();
  }
  document.querySelectorAll("[data-machine]").forEach(node=>mountMachine(node,node.dataset.machine));
  document.querySelectorAll("[data-drive]").forEach(mountDrive);
  document.querySelectorAll("[data-svm]").forEach(mountSvm);
  document.querySelectorAll("[data-ifoc-commands]").forEach(mountIfocCommands);
  document.querySelectorAll("[data-drive-trace]").forEach(mountDriveTrace);
  document.querySelectorAll("[data-numerical]").forEach(mountNumerical);
  document.querySelectorAll("[data-fit]").forEach(mountFit);
})();
