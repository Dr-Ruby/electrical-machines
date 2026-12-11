(function(){
  "use strict";
  const V=window.Visuals, equationData=window.LECTURE_EQUATIONS||[];
  const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const pages=[
    ["start","index.html","Overview","home","Electrical machine models and simulations"],
    ["bridge","transformer.html","Transformer Analogy","bridge","Coupled windings, turns ratio, leakage, Park transform"],
    ["im","induction.html","Induction Machines","im","Squirrel cage, wound rotor, slip, saturation, double cage"],
    ["sm","synchronous.html","Synchronous Machines","sm","Damper, rotor angle, generator, SSTAC, ATTAC, fault"],
    ["bldc","bldc.html","Brushless DC Motors","bldc","Hall, brushless, commutation, trapezoid, 180° and 120°"],
    ["drives","drives.html","Machine Drives","inverter","V/Hz, IFOC, inverter, space-vector PWM, slip compensation, slew rate, current regulation, Simulink traces"],
    ["labs","labs.html","Advanced Labs","lab","Parameter identification, rotor resistance, solver, stiffness, eigenvalues"],
    ["equations","equations.html","Equation Library","eq","Lecture equations and model variables"],
    ["sources","sources.html","References","source","Juri Jatskevich, lecture slides, validation, Simulink models"]
  ];
  const active=document.body.dataset.page;
  const current=pages.find(x=>x[0]===active);
  const link=(row)=>'<a href="'+row[1]+'"'+(row[0]===active?' aria-current="page"':'')+'>'+V.svg(row[3])+'<span>'+row[2]+'</span></a>';
  const authorMark='<address class="author-watermark" aria-label="Author contact"><strong>Yizuo Chen</strong>'+
    '<a href="mailto:yizuo712@ece.ubc.ca">yizuo712@ece.ubc.ca</a>'+
    '<a href="mailto:yizuo.chen@mail.utoronto.ca">yizuo.chen@mail.utoronto.ca</a>'+
    '<span class="author-profiles"><a href="https://dr-ruby.github.io/ychen_projs/">Portfolio</a>'+
    '<a href="https://www.linkedin.com/in/yizuochen7012/">LinkedIn</a></span></address>';
  document.body.insertAdjacentHTML("afterbegin",'<a class="skip" href="#main">Skip to main content</a>'+
    '<aside class="sidebar" id="sidebar" aria-label="Course sidebar"><a class="brand" href="index.html"><span class="brand-mark">'+V.svg("brand")+
    '</span><span><strong>Machine Dynamics</strong></span></a>'+
    '<nav aria-label="Main navigation"><div class="nav-label">Topics</div>'+pages.slice(0,6).map(link).join("")+
    '<div class="nav-label">Resources</div>'+pages.slice(6).map(link).join("")+
    '</nav>'+authorMark+'</aside>');
  const shell=document.querySelector(".shell");
  shell.insertAdjacentHTML("afterbegin",'<header class="topbar"><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="sidebar" aria-label="Open menu">'+V.svg("menu")+
    '</button><div class="crumb"><span class="crumb-prefix">Machine Dynamics <span aria-hidden="true">/</span> </span><strong>'+esc(current?.[2])+
    '</strong></div><button type="button" class="search-open" aria-label="Search topics and equations">'+V.svg("search")+'<span>Search</span><kbd>Ctrl K</kbd></button></header>');
  shell.insertAdjacentHTML("beforeend",'<footer class="site-foot"><a href="sources.html">References and validation</a>'+authorMark+'</footer>');
  const menu=document.querySelector(".menu-toggle"), side=document.querySelector(".sidebar");
  menu.onclick=()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",open);side.dataset.open=open;menu.setAttribute("aria-label",open?"Close menu":"Open menu");};
  document.body.insertAdjacentHTML("beforeend",'<dialog id="search-dialog" aria-labelledby="search-title"><div class="dialog-bar"><h2 id="search-title">Search</h2><button type="button" class="btn secondary">Close</button></div>'+
    '<label class="visually-hidden" for="course-query">Topic or symbol</label><input type="search" class="search-field" id="course-query" placeholder="ATTAC, slip, or rotor flux"><div class="search-results" aria-live="polite"></div></dialog>');
  const dialog=document.querySelector("#search-dialog"), query=dialog.querySelector("input"), results=dialog.querySelector(".search-results");
  const greek={α:"alpha",β:"beta",γ:"gamma",δ:"delta",ε:"epsilon",θ:"theta",λ:"lambda",η:"eta",μ:"mu",π:"pi",ρ:"rho",σ:"sigma",τ:"tau",φ:"phi",ψ:"psi",ω:"omega"};
  const fold=s=>String(s??"").normalize("NFKD").toLowerCase().replace(/[−–—]/g,"-").replace(/[’′]/g,"'")
    .replace(/[αβγδεθλημπρστφψω]/g,ch=>greek[ch]||ch);
  const matches=(hay,words)=>words.every(w=>fold(hay).includes(w));
  function formulaTerms(item){
    const aliases=/approximate transient torque/i.test(item.title)?"ATTAC":
      /steady.state torque.angle/i.test(item.title)?"SSTAC":"";
    return [item.title,item.topic,item.tex,item.meaning,item.symbols,item.source,aliases].join(" ");
  }
  const index=pages.map(p=>({title:p[2],href:p[1],sub:p[4],terms:p.join(" ")})).concat([
    {title:"SSTAC and ATTAC",href:"synchronous.html#machine-lab",sub:"Torque–angle simulation",terms:"equal area critical clearing fault sstac attac δ delta"},
    {title:"Rotor Parameter Identification",href:"labs.html#identification",sub:"Parameter estimation",terms:"parameter identification fit rotor resistance inertia leakage residual"},
    {title:"Solver Selection",href:"labs.html#solvers",sub:"Numerical integration",terms:"ode45 ode15s ode23t stiffness eigenvalue stiff nonstiff solver"},
    ...equationData.map(e=>({title:e.title,href:"equations.html#"+e.id,sub:e.source,terms:formulaTerms(e)}))]);
  function search(){
    const tokens=fold(query.value).trim().split(/\s+/).filter(Boolean);
    const hits=tokens.length?index.filter(x=>matches(x.title+" "+x.sub+" "+x.terms,tokens)).slice(0,24):index.slice(0,8);
    results.innerHTML=hits.length?hits.map(x=>'<a href="'+esc(x.href)+'"><strong>'+esc(x.title)+'</strong><small>'+esc(x.sub)+'</small></a>').join(""):'<p>No matching lessons or equations.</p>';
  }
  function openSearch(){if(menu.getAttribute("aria-expanded")==="true")menu.click();dialog.showModal();search();query.focus();}
  document.querySelector(".search-open").onclick=openSearch;
  dialog.querySelector("button").onclick=()=>dialog.close();
  query.oninput=search;
  query.onkeydown=e=>{if(e.key==="Enter"&&results.querySelector("a"))results.querySelector("a").click();};
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();else if(e.target.closest("a"))dialog.close();});
  document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();if(!dialog.open)openSearch();}if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true")menu.click();});
  function math(area){
    area.querySelectorAll("[data-tex]").forEach(node=>{
      const expr=node.dataset.tex;
      if(window.katex)window.katex.render(expr,node,{displayMode:node.classList.contains("eq-block"),throwOnError:false,strict:"ignore",trust:false});
      else node.textContent=expr;
    });
  }
  document.querySelectorAll("[data-photo]").forEach(node=>{
    const x=window.MACHINE_PHOTOS?.[node.dataset.photo];
    if(x)node.innerHTML='<img loading="lazy" src="'+esc(x.src)+'" alt="'+esc(x.alt)+'"><figcaption>'+esc(x.caption)+' <a href="'+esc(x.url)+'">'+esc(x.credit)+'</a> · <a href="'+esc(x.licenseUrl)+'">'+esc(x.license)+'</a></figcaption>';
  });
  document.querySelectorAll("[data-models]").forEach(node=>{
    const items=window.COURSE_MODELS||[], find=node.dataset.models;
    const rows=find?items.filter(item=>item.key===find):items;
    node.innerHTML=rows.map(x=>'<div class="model-row"><div><h3>'+esc(x.title)+'</h3><p>'+esc(x.release)+' · '+esc(x.models)+' models</p>'+
      '<details><summary>Dependencies and validation</summary><p>'+esc(x.details)+'</p>'+
      (x.verification?'<p class="source-note">'+esc(x.verification)+'</p>':'')+'</details></div>'+
      '<a class="btn secondary" href="'+esc(x.href)+'" download>Download ZIP</a></div>').join("");
  });
  document.querySelectorAll("[data-steps]").forEach(root=>{
    const btns=Array.from(root.querySelectorAll("button[data-step]"));
    btns.forEach(b=>b.onclick=()=>{
      btns.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
      root.querySelectorAll("[data-step-content]").forEach(x=>{x.hidden=x.dataset.stepContent!==b.dataset.step;});
    });
    btns[0]?.click();
  });
  const eqRoot=document.querySelector("[data-equation-catalog]");
  if(eqRoot){
    const lectureIds={4:"induction",5:"synchronous",6:"converters",7:"drives",8:"bldc"};
    const sourceReference=source=>esc(source).replace(/\bModule ([4-8])\b/g,(_,n)=>
      '<a href="sources.html#ref-'+lectureIds[n]+'">Jatskevich ['+(Number(n)-3)+']</a>');
    const searchBox=document.querySelector("#equation-query"), filter=document.querySelector("#equation-topic"), tally=document.querySelector("#equation-count");
    Array.from(new Set(equationData.map(x=>x.topic))).forEach(t=>filter.add(new Option(t,t)));
    function paint(){
      const words=fold(searchBox.value).trim().split(/\s+/).filter(Boolean), topic=filter.value;
      const entries=equationData.filter(e=>(!topic||e.topic===topic)&&matches(formulaTerms(e),words));
      tally.textContent=entries.length+" of "+equationData.length+" indexed equations";
      eqRoot.innerHTML=entries.map(e=>'<article class="panel equation-card" id="'+esc(e.id)+'"><p class="tag">'+esc(e.topic)+'</p><h3>'+
        esc(e.title)+'</h3><div class="eq-block" data-tex="'+esc(e.tex)+'"></div><p>'+esc(e.meaning)+
        '</p><details><summary>Symbols and units</summary><p class="source-note">'+esc(e.symbols)+'</p></details>'+
        '<p class="source-note">'+sourceReference(e.source)+' · <a href="'+esc(e.lesson)+'">Related section</a></p></article>').join("");
      math(eqRoot);
    }
    searchBox.oninput=paint;filter.onchange=paint;paint();
    function jump(){const id=decodeURIComponent(location.hash.slice(1));if(id)document.getElementById(id)?.scrollIntoView();}
    window.addEventListener("hashchange",()=>{if(!document.getElementById(location.hash.slice(1))){searchBox.value="";filter.value="";paint();}jump();});
    requestAnimationFrame(jump);
  }
  const verification=document.querySelector("[data-verification]");
  if(verification){
    const refs=window.COURSE_TRACES||{};
    const sm=Pcase("sm"), im=Pcase("im"), reversal=Pcase("imReversal"), attac=window.Physics.smAnalysis();
    function Pcase(name){
      const P=window.Physics,ref=refs[name];if(!ref?.t?.length)return null;
      const fn=name==="sm"?P.smRun:P.imRun;
      const parameters=name==="imReversal"?{scenario:"reversal",load:1980}:{};
      const data=fn(parameters,{duration:ref.t.at(-1)}).data;
      const error=key=>P.rms(ref.t.map((t,i)=>P.interpolate(data,t,key)-ref[key][i]));
      return {source:ref.source,n:ref.t.length,duration:ref.t.at(-1),speed:error("omega"),
        angle:name==="sm"?error("delta")*180/Math.PI:0,torque:error("torque"),ia:error("ia")};
    }
    verification.innerHTML='<div class="table-wrap"><table><thead><tr><th>Case</th><th>Validation against source</th></tr></thead><tbody>'+
      '<tr><td>Induction motor, no-load startup</td><td>'+(im?'RMSE '+V.fmt(im.speed,5)+' rad/s (speed), '+V.fmt(im.torque,2)+' N·m (torque), '+V.fmt(im.ia,2)+' A (phase A current). '+im.n+' recorded samples over '+im.duration+' s.':'Reference trace unavailable.')+'</td></tr>'+
      '<tr><td>Induction motor, load reversal</td><td>'+(reversal?'RMSE '+V.fmt(reversal.speed,5)+' rad/s (speed), '+V.fmt(reversal.torque,2)+' N·m (torque), '+V.fmt(reversal.ia,2)+' A (phase A current). '+reversal.n+' recorded samples over '+reversal.duration+' s.':'Reference trace unavailable.')+'</td></tr>'+
      '<tr><td>Generator, 0.30 s terminal fault</td><td>'+(sm?'RMSE '+V.fmt(sm.angle,5)+'° (electrical angle), '+V.fmt(sm.speed,7)+' pu (speed), '+V.fmt(sm.torque,4)+' pu (torque). '+sm.n+' recorded samples over '+sm.duration+' s.':'Reference trace unavailable.')+'</td></tr>'+
      '<tr><td>Generator, equal-area estimate</td><td>Calculated '+V.fmt(attac.time,6)+' s and '+V.fmt(attac.critical*180/Math.PI,4)+'°. Reference values 0.332813 s and 128.8799°.</td></tr></tbody></table></div>';
  }
  math(document);
})();
