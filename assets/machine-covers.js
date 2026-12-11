(function(){
  "use strict";
  const P=window.Physics, V=window.Visuals;
  const models={
    im:{
      label:"Induction machine", defaults:P.imDefaults, field:"rotor", control:"Rotor",
      variants:[["single","Squirrel cage"],["double","Double cage"],["wound","Wound rotor"]],
      run:config=>P.imRun({...config,external:config.rotor==="wound" ? .38 : 0},{duration:1.5}).data
    },
    sm:{
      label:"Synchronous machine", defaults:{...P.smDefaults,poles:6,geometry:"salient"}, field:"geometry", control:"Rotor",
      variants:[["salient","Salient pole"],["round","Round rotor"]],
      run:config=>P.smRun({...config,xq:config.geometry==="salient" ? 1.1 : P.smDefaults.xq},{duration:1.8}).data
    },
    bldc:{
      label:"Brushless DC motor", defaults:P.blDefaults, field:"conduction", control:"Conduction",
      variants:[[180,"180°"],[120,"120°"]],
      run:config=>P.blRun({...config,conduction:Number(config.conduction)},{duration:1.2}).data
    }
  };
  function still(model,config){
    const thetaM=.35, thetaR=thetaM*config.poles/2;
    const currents={im:[140,-65,-75],sm:[.75,-1,.25],bldc:[18,-18,0]}[model];
    return {thetaM,thetaR,flux:1,fluxAngle:thetaR+.45,busAngle:thetaR-.7,rotorCurrent:115,damper:.2,
      ia:currents[0],ib:currents[1],ic:currents[2]};
  }
  function select(label,choices,value){
    const wrapper=document.createElement("label"), input=document.createElement("select");
    wrapper.append(label,input);
    for(const [key,name] of choices)input.add(new Option(name,key));
    input.value=value;
    return {wrapper,input};
  }
  function mountControls(card,view,mode){
    const model=models[mode], config={...model.defaults}, controls=document.createElement("div");
    controls.className="cover-controls";
    const poles=select("Poles",[2,4,6,8,10,12].map(value=>[value,String(value)]),config.poles);
    const variant=select(model.control,model.variants,config[model.field]);
    const play=document.createElement("button"), status=document.createElement("p");
    play.type="button";play.className="btn secondary";
    status.className="source-note";status.hidden=true;status.setAttribute("role","status");
    controls.append(poles.wrapper,variant.wrapper,play,status);
    card.querySelector(".open-link").before(controls);
    let data=null,frame=null,time=0,origin=null;
    const secondsPerMillisecond=.00021;
    function label(running){
      play.textContent=running?"Pause":"Play";
      play.setAttribute("aria-label",play.textContent+" "+model.label+" preview");
    }
    function pause(){
      if(frame!==null)cancelAnimationFrame(frame);
      frame=null;
      origin=null;
      label(false);
    }
    function reset(){
      pause();
      config.poles=Number(poles.input.value);
      config[model.field]=variant.input.value;
      data=null;
      time=0;
      status.hidden=true;
      view.render(still(mode,config),config);
    }
    function animate(now){
      origin??=now-time/secondsPerMillisecond;
      time=Math.min((now-origin)*secondsPerMillisecond,data.at(-1).t);
      view.render(P.nearest(data,time),config);
      if(time<data.at(-1).t)frame=requestAnimationFrame(animate);
      else pause();
    }
    play.addEventListener("click",()=>{
      if(frame!==null){pause();return;}
      try{
        data??=model.run(config);
        if(time>=data.at(-1).t)time=0;
        label(true);
        frame=requestAnimationFrame(animate);
      }catch(error){
        pause();
        status.textContent=error.message;
        status.hidden=false;
      }
    });
    controls.addEventListener("change",reset);
    reset();
  }
  document.querySelectorAll("[data-inverter-symbol]").forEach(host=>{host.innerHTML=V.svg("inverter");});
  document.querySelectorAll("canvas[data-cover]").forEach(canvas=>{
    const mode=canvas.dataset.cover, view=V.machine(canvas,mode,{compact:true}), card=canvas.closest("[data-cover-controls]");
    if(card)mountControls(card,view,mode);
    else view.render(still(mode,models[mode].defaults),models[mode].defaults);
  });
})();
