import { useState, useEffect } from "react";

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const DAY_SHORT = ["MON","TUE","WED","THU","FRI","SAT","SUN"];

const SCHEDULE = {
  Monday: [
    { id:"mon-1", label:"Crypto & Network Security Lab", sub:"CS16202 · LAB · 10:30 AM–12:30 PM", color:"#22d3ee", type:"LAB" },
    { id:"mon-2", label:"Cloud Computing", sub:"CS16105 · CLASS · 4:00–5:00 PM", color:"#60a5fa", type:"CLASS" },
    { id:"mon-3", label:"GRE Vocab + Quant", sub:"20 words + 30 min quant · 2:00–3:00 PM", color:"#34d399", type:"GRE" },
    { id:"mon-4", label:"LeetCode DSA", sub:"2 problems (Arrays/Strings) · 6:30–8:00 PM", color:"#fb923c", type:"DSA" },
    { id:"mon-5", label:"Deep Learning (Self-Study)", sub:"CNN/RNN/Transformers · 9:00–10:30 PM", color:"#f87171", type:"STUDY" },
    { id:"mon-6", label:"MS Germany Tasks", sub:"Internship search + Prof emails · 10:30 PM", color:"#f472b6", type:"MS" },
  ],
  Tuesday: [
    { id:"tue-1", label:"Machine Learning", sub:"CS16101 · CLASS · 10:30 AM–12:30 PM", color:"#60a5fa", type:"CLASS" },
    { id:"tue-2", label:"Cryptography & Network Security", sub:"CS16102 · CLASS · 11:30 AM–12:30 PM", color:"#60a5fa", type:"CLASS" },
    { id:"tue-3", label:"Deep Learning Lab", sub:"CS16104 · LAB · 12:30–2:00 PM", color:"#22d3ee", type:"LAB" },
    { id:"tue-4", label:"Cloud Computing", sub:"CS16105 · CLASS · 3:00–5:00 PM", color:"#60a5fa", type:"CLASS" },
    { id:"tue-5", label:"LeetCode DSA", sub:"2 problems (Trees/Graphs) · 6:30–8:00 PM", color:"#fb923c", type:"DSA" },
    { id:"tue-6", label:"Cryptography (Self-Study)", sub:"AES, RSA, Hash functions · 9:00–10:30 PM", color:"#f87171", type:"STUDY" },
    { id:"tue-7", label:"GRE Quant", sub:"Timed drills · 10:30 PM–12:00 AM", color:"#34d399", type:"GRE" },
  ],
  Wednesday: [
    { id:"wed-1", label:"Image Processing", sub:"CS16103 · CLASS · 9:30–10:30 AM", color:"#60a5fa", type:"CLASS" },
    { id:"wed-2", label:"Machine Learning", sub:"CS16101 · CLASS · 10:30–11:30 AM", color:"#60a5fa", type:"CLASS" },
    { id:"wed-3", label:"Cryptography & Net Sec", sub:"CS16102 · CLASS · 11:30 AM–12:30 PM", color:"#60a5fa", type:"CLASS" },
    { id:"wed-4", label:"Deep Learning Lab (CS16104 + CS16204)", sub:"LAB · 2:00–5:00 PM", color:"#22d3ee", type:"LAB" },
    { id:"wed-5", label:"Entrepreneurship (Online)", sub:"HS16102 · CLASS · 5:00–6:30 PM", color:"#60a5fa", type:"CLASS" },
    { id:"wed-6", label:"LeetCode DSA", sub:"2 problems + contest · 6:30–8:00 PM", color:"#fb923c", type:"DSA" },
    { id:"wed-7", label:"GATE Prep", sub:"OS / DBMS / CN · 9:00–10:30 PM", color:"#a78bfa", type:"GATE" },
    { id:"wed-8", label:"Project Work", sub:"Implement model · 10:30 PM–12:00 AM", color:"#fbbf24", type:"PROJECT" },
  ],
  Thursday: [
    { id:"thu-1", label:"Image Processing", sub:"CS16103 · CLASS · 9:30–10:30 AM", color:"#60a5fa", type:"CLASS" },
    { id:"thu-2", label:"Machine Learning", sub:"CS16101 · CLASS · 10:30–11:30 AM", color:"#60a5fa", type:"CLASS" },
    { id:"thu-3", label:"Cryptography & Net Sec", sub:"CS16102 · CLASS · 11:30 AM–12:30 PM", color:"#60a5fa", type:"CLASS" },
    { id:"thu-4", label:"Deep Learning Lab", sub:"CS16104 · LAB · 12:30–2:00 PM", color:"#22d3ee", type:"LAB" },
    { id:"thu-5", label:"ML Lab (CS16201)", sub:"PKL · CL-3 · 3:00–5:00 PM", color:"#22d3ee", type:"LAB" },
    { id:"thu-6", label:"LeetCode DSA", sub:"2 problems (mock) · 6:30–8:00 PM", color:"#fb923c", type:"DSA" },
    { id:"thu-7", label:"Cloud Computing (Self-Study)", sub:"Docker, K8s · 9:00–10:30 PM", color:"#f87171", type:"STUDY" },
    { id:"thu-8", label:"German Language", sub:"Nicos Weg A1/A2 · 10:30 PM–12:00 AM", color:"#e879f9", type:"GERMAN" },
  ],
  Friday: [
    { id:"fri-1", label:"Cloud Computing", sub:"CS16105 · CLASS · 9:30–10:30 AM", color:"#60a5fa", type:"CLASS" },
    { id:"fri-2", label:"Image Processing", sub:"CS16103 · CLASS · 10:30–11:30 AM", color:"#60a5fa", type:"CLASS" },
    { id:"fri-3", label:"Miscellaneous", sub:"ZZ16201 · CLASS · 11:30 AM–12:30 PM", color:"#60a5fa", type:"CLASS" },
    { id:"fri-4", label:"Image Processing Lab (CS16203)", sub:"PKK · CL-3 · 3:00–5:00 PM", color:"#22d3ee", type:"LAB" },
    { id:"fri-5", label:"Entrepreneurship (Online)", sub:"HS16102 · CLASS · 5:00–6:30 PM", color:"#60a5fa", type:"CLASS" },
    { id:"fri-6", label:"LeetCode DSA", sub:"2 problems · 6:30–8:00 PM", color:"#fb923c", type:"DSA" },
    { id:"fri-7", label:"GATE — Algorithms", sub:"Full section · 9:00–10:30 PM", color:"#a78bfa", type:"GATE" },
    { id:"fri-8", label:"SOP / Profile Building", sub:"Draft para, LinkedIn · 10:30 PM", color:"#f472b6", type:"MS" },
  ],
  Saturday: [
    { id:"sat-1", label:"GRE Vocab", sub:"20 words + flashcards · 8:00 AM", color:"#34d399", type:"GRE" },
    { id:"sat-2", label:"LeetCode DSA (Intensive)", sub:"4 problems · 9:30–11:30 AM", color:"#fb923c", type:"DSA" },
    { id:"sat-3", label:"GATE Prep", sub:"Algorithms / TOC · 11:30 AM–1:30 PM", color:"#a78bfa", type:"GATE" },
    { id:"sat-4", label:"Deep Learning + Image Processing", sub:"Self-Study · 1:30–3:00 PM", color:"#f87171", type:"STUDY" },
    { id:"sat-5", label:"Project Work", sub:"ML/DL model + GitHub push · 3:00–5:00 PM", color:"#fbbf24", type:"PROJECT" },
    { id:"sat-6", label:"German Language", sub:"Duolingo + Nicos Weg · 5:00–6:30 PM", color:"#e879f9", type:"GERMAN" },
    { id:"sat-7", label:"University & Scholarship Research", sub:"DAAD, TUM, KIT · 6:30–8:00 PM", color:"#f472b6", type:"MS" },
    { id:"sat-8", label:"Cryptography Study", sub:"PKI, Protocols · 9:00–10:30 PM", color:"#f87171", type:"STUDY" },
    { id:"sat-9", label:"GRE Full Mock Section", sub:"Timed · 10:30 PM–12:00 AM", color:"#34d399", type:"GRE" },
  ],
  Sunday: [
    { id:"sun-1", label:"GitHub & Projects", sub:"Code, commit, README · 9:30–10:30 AM", color:"#fbbf24", type:"PROJECT" },
    { id:"sun-2", label:"MS Germany Research", sub:"TUM/RWTH profs + programs · 10:30–11:30 AM", color:"#f472b6", type:"MS" },
    { id:"sun-3", label:"SOP Drafting", sub:"Outline + paragraph · 11:30 AM–12:30 PM", color:"#f472b6", type:"MS" },
    { id:"sun-4", label:"GRE Verbal + Quant", sub:"Practice test · 1:30–3:00 PM", color:"#34d399", type:"GRE" },
    { id:"sun-5", label:"Research Paper Reading", sub:"1 arxiv paper + notes · 3:00–5:00 PM", color:"#fbbf24", type:"RESEARCH" },
    { id:"sun-6", label:"GATE Mock Test", sub:"Full 1-hr subject mock · 6:30–8:00 PM", color:"#a78bfa", type:"GATE" },
    { id:"sun-7", label:"Weekly All-Subject Review", sub:"Revise all 6 highlights · 9:00–10:30 PM", color:"#f87171", type:"STUDY" },
    { id:"sun-8", label:"Weekly Planning", sub:"Review week, plan next · 10:30 PM–12:00 AM", color:"#94a3b8", type:"PLAN" },
  ],
};

const TIME_SLOTS = [
  "8:00–9:30 AM","9:30–10:30 AM","10:30–11:30 AM","11:30 AM–12:30 PM",
  "12:30–1:30 PM","1:30–2:00 PM","2:00–3:00 PM","3:00–4:00 PM",
  "4:00–5:00 PM","5:00–6:30 PM","6:30–8:00 PM","8:00–9:00 PM",
  "9:00–10:30 PM","10:30 PM–12:00 AM","12:00–12:30 AM",
];

const TIMETABLE = {
  "8:00–9:30 AM":       { Mon:["Wake-up","wake"],            Tue:["Wake-up","wake"],              Wed:["Wake-up","wake"],               Thu:["Wake-up","wake"],               Fri:["Wake-up","wake"],               Sat:["GRE Vocab","gre"],          Sun:["Slow Morning","wake"] },
  "9:30–10:30 AM":      { Mon:["Settle / Commute","break"],  Tue:["ML (CS16101)","class"],        Wed:["Image Processing","class"],      Thu:["Image Processing","class"],      Fri:["Cloud Computing","class"],      Sat:["LeetCode DSA","dsa"],        Sun:["GitHub / Projects","project"] },
  "10:30–11:30 AM":     { Mon:["Crypto Lab","lab"],          Tue:["ML (CS16101)","class"],        Wed:["ML (CS16101)","class"],          Thu:["ML (CS16101)","class"],          Fri:["Image Processing","class"],     Sat:["LeetCode DSA","dsa"],        Sun:["MS Germany Research","ms"] },
  "11:30 AM–12:30 PM":  { Mon:["Crypto Lab","lab"],          Tue:["Cryptography","class"],        Wed:["Cryptography","class"],          Thu:["Cryptography","class"],          Fri:["Prof. Practice IV","class"],    Sat:["GATE Prep","gate"],          Sun:["SOP Drafting","ms"] },
  "12:30–1:30 PM":      { Mon:["🍱 Lunch","break"],          Tue:["DL Lab","lab"],                Wed:["🍱 Lunch","break"],              Thu:["DL Lab","lab"],                  Fri:["🍱 Lunch","break"],             Sat:["GATE Prep","gate"],          Sun:["🍱 Lunch","break"] },
  "1:30–2:00 PM":       { Mon:["🍱 Lunch","break"],          Tue:["DL Lab (cont.)","lab"],        Wed:["🍱 Lunch","break"],              Thu:["DL Lab (cont.)","lab"],          Fri:["🍱 Lunch","break"],             Sat:["DL + IP Study","study"],     Sun:["GRE Practice","gre"] },
  "2:00–3:00 PM":       { Mon:["GRE Vocab + Quant","gre"],   Tue:["🍱 Lunch","break"],            Wed:["DL Lab (CS16104)","lab"],        Thu:["🍱 Lunch","break"],              Fri:["🍱 Lunch","break"],             Sat:["DL + IP Study","study"],     Sun:["GRE Practice","gre"] },
  "3:00–4:00 PM":       { Mon:["Subject Study (ML)","study"],Tue:["Cloud Computing","class"],     Wed:["DL Lab (CS16204)","lab"],        Thu:["ML Lab (CS16201)","lab"],        Fri:["IP Lab (CS16203)","lab"],       Sat:["Project Work","project"],    Sun:["Research Paper","research"] },
  "4:00–5:00 PM":       { Mon:["Cloud Computing","class"],   Tue:["Cloud Computing","class"],     Wed:["DL Lab (cont.)","lab"],          Thu:["ML Lab (cont.)","lab"],          Fri:["IP Lab (cont.)","lab"],         Sat:["GitHub Push","project"],     Sun:["Research Notes","research"] },
  "5:00–6:30 PM":       { Mon:["☕ Break / Walk","break"],   Tue:["☕ Break / Walk","break"],     Wed:["Entrepreneurship","class"],      Thu:["☕ Break / Walk","break"],       Fri:["Entrepreneurship","class"],     Sat:["German Language","german"],  Sun:["Free Time","break"] },
  "6:30–8:00 PM":       { Mon:["LeetCode / DSA","dsa"],      Tue:["LeetCode / DSA","dsa"],        Wed:["LeetCode / DSA","dsa"],          Thu:["LeetCode / DSA","dsa"],          Fri:["LeetCode / DSA","dsa"],         Sat:["University Research","ms"],  Sun:["GATE Mock Test","gate"] },
  "8:00–9:00 PM":       { Mon:["🍽️ Dinner","break"],        Tue:["🍽️ Dinner","break"],          Wed:["🍽️ Dinner","break"],            Thu:["🍽️ Dinner","break"],            Fri:["🍽️ Dinner","break"],           Sat:["🍽️ Dinner","break"],        Sun:["🍽️ Dinner","break"] },
  "9:00–10:30 PM":      { Mon:["Deep Learning Study","study"],Tue:["Cryptography Study","study"], Wed:["GATE Prep","gate"],              Thu:["Cloud Computing Study","study"], Fri:["GATE — Algorithms","gate"],     Sat:["Cryptography Study","study"],Sun:["Weekly Review","study"] },
  "10:30 PM–12:00 AM":  { Mon:["MS Germany Tasks","ms"],     Tue:["GRE Quant","gre"],             Wed:["Project Work","project"],        Thu:["German Language","german"],      Fri:["SOP / Profile","ms"],           Sat:["GRE Full Mock","gre"],       Sun:["Weekly Planning","plan"] },
  "12:00–12:30 AM":     { Mon:["🌙 Wind Down","sleep"],      Tue:["🌙 Wind Down","sleep"],        Wed:["🌙 Wind Down","sleep"],          Thu:["🌙 Wind Down","sleep"],          Fri:["🌙 Wind Down","sleep"],         Sat:["🌙 Wind Down","sleep"],      Sun:["🌙 Wind Down","sleep"] },
};

// Dark-theme cell palette: bg is very subtle tint, text is bright accent
const CS = {
  class:   { bg:"rgba(96,165,250,0.10)",  text:"#93c5fd", border:"rgba(96,165,250,0.25)" },
  lab:     { bg:"rgba(34,211,238,0.10)",  text:"#67e8f9", border:"rgba(34,211,238,0.25)" },
  gre:     { bg:"rgba(52,211,153,0.10)",  text:"#6ee7b7", border:"rgba(52,211,153,0.25)" },
  dsa:     { bg:"rgba(251,146,60,0.12)",  text:"#fdba74", border:"rgba(251,146,60,0.28)" },
  gate:    { bg:"rgba(167,139,250,0.10)", text:"#c4b5fd", border:"rgba(167,139,250,0.25)" },
  ms:      { bg:"rgba(244,114,182,0.10)", text:"#f9a8d4", border:"rgba(244,114,182,0.25)" },
  project: { bg:"rgba(251,191,36,0.10)",  text:"#fde68a", border:"rgba(251,191,36,0.25)" },
  study:   { bg:"rgba(248,113,113,0.10)", text:"#fca5a5", border:"rgba(248,113,113,0.25)" },
  german:  { bg:"rgba(232,121,249,0.10)", text:"#f0abfc", border:"rgba(232,121,249,0.25)" },
  research:{ bg:"rgba(251,191,36,0.10)",  text:"#fde68a", border:"rgba(251,191,36,0.25)" },
  plan:    { bg:"rgba(148,163,184,0.08)", text:"#94a3b8", border:"rgba(148,163,184,0.18)" },
  break:   { bg:"rgba(30,41,59,0.6)",     text:"#475569", border:"rgba(30,41,59,0.4)" },
  wake:    { bg:"rgba(15,23,42,0.4)",     text:"#334155", border:"rgba(15,23,42,0.2)" },
  sleep:   { bg:"rgba(15,23,42,0.6)",     text:"#334155", border:"rgba(15,23,42,0.3)" },
};

const DISCIPLINE_LEVELS = [
  { min:0,  label:"Not Started",    emoji:"😴", color:"#64748b" },
  { min:1,  label:"Getting There",  emoji:"🌱", color:"#f97316" },
  { min:40, label:"Building Habit", emoji:"💪", color:"#eab308" },
  { min:60, label:"Disciplined",    emoji:"🔥", color:"#22c55e" },
  { min:80, label:"Super Focused",  emoji:"⚡", color:"#3b82f6" },
  { min:95, label:"Absolute Beast", emoji:"🏆", color:"#a855f7" },
];
function getLevel(pct) { let l=DISCIPLINE_LEVELS[0]; for(const x of DISCIPLINE_LEVELS){if(pct>=x.min)l=x;} return l; }
function getWeekKey(off=0){const n=new Date();const m=new Date(n);m.setDate(n.getDate()-((n.getDay()+6)%7)+off*7);return m.toISOString().slice(0,10);}

function Ring({pct,size=56,stroke=6,color="#3b82f6"}){
  const r=(size-stroke*2)/2,c=2*Math.PI*r;
  return(
    <svg width={size} height={size} style={{transform:"rotate(-90deg)",flexShrink:0}}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1e293b" strokeWidth={stroke}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={c} strokeDashoffset={c-(pct/100)*c}
        style={{transition:"stroke-dashoffset 0.5s ease",strokeLinecap:"round"}}/>
    </svg>
  );
}
function Bar({pct,color,h=5}){
  return(
    <div style={{background:"#1e293b",borderRadius:99,height:h,overflow:"hidden"}}>
      <div style={{width:`${pct}%`,height:"100%",background:color,borderRadius:99,transition:"width 0.5s ease"}}/>
    </div>
  );
}

// Dark theme tokens
const D = {
  bg:       "#080d17",
  surface:  "#0e1525",
  surface2: "#111827",
  card:     "#0f172a",
  border:   "#1e293b",
  border2:  "#243044",
  text:     "#f1f5f9",
  muted:    "#64748b",
  subtle:   "#334155",
};

export default function App() {
  const SK = "studyos_dark_v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(SK))||{}; } catch { return {}; } };
  const todayIdx = (() => { const d=new Date().getDay(); return d===0?6:d-1; })();

  const [checked,   setChecked]   = useState(load);
  const [weekOff,   setWeekOff]   = useState(0);
  const [activeDay, setActiveDay] = useState(DAYS[todayIdx]);
  const [rTab,      setRTab]      = useState("checklist");

  const weekKey = getWeekKey(weekOff);
  useEffect(()=>{ try{localStorage.setItem(SK,JSON.stringify(checked));}catch{} },[checked]);

  const toggle = id => { const k=`${weekKey}_${id}`; setChecked(p=>({...p,[k]:!p[k]})); };
  const isDone = id => !!checked[`${weekKey}_${id}`];

  const dayProg = day => {
    const items=SCHEDULE[day], done=items.filter(i=>isDone(i.id)).length;
    return {done,total:items.length,pct:Math.round((done/items.length)*100)};
  };
  const weekProg = () => {
    let done=0,total=0;
    DAYS.forEach(d=>{const p=dayProg(d);done+=p.done;total+=p.total;});
    return {done,total,pct:Math.round((done/total)*100)};
  };

  const wp = weekProg();
  const wl = getLevel(wp.pct);

  const pastWeeks = Array.from({length:4},(_,i)=>{
    const wk=getWeekKey(-(i+1)); let done=0,total=0;
    DAYS.forEach(d=>SCHEDULE[d].forEach(item=>{total++;if(checked[`${wk}_${item.id}`])done++;}));
    return {wk,done,total,pct:total?Math.round((done/total)*100):0,label:i===0?"Last Week":`${i+1}w ago`};
  });

  const jumpTo = day => { setActiveDay(day); setRTab("checklist"); };

  return (
    <div style={{minHeight:"100vh",background:D.bg,color:D.text,fontFamily:"'Inter','Segoe UI',sans-serif",display:"flex",flexDirection:"column",overflow:"hidden"}}>
      <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"/>

      {/* ── TOPBAR ── */}
      <div style={{background:D.surface,borderBottom:`1px solid ${D.border}`,padding:"12px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,position:"sticky",top:0,zIndex:100,backdropFilter:"blur(12px)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div>
            <span style={{fontFamily:"'Instrument Serif',serif",fontSize:18,fontWeight:400,color:D.text,letterSpacing:"-0.3px"}}>Rani's Study Timetable</span>
            <span style={{fontSize:11,color:D.muted,marginLeft:8,letterSpacing:"0.05em"}}>3RD YEAR · B.TECH CSE</span>
          </div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          {/* week nav */}
          <div style={{display:"flex",alignItems:"center",gap:4,background:D.card,borderRadius:8,padding:"5px 10px",border:`1px solid ${D.border}`}}>
            <button onClick={()=>setWeekOff(o=>o-1)} style={{background:"none",border:"none",cursor:"pointer",color:D.muted,fontSize:16,lineHeight:1,padding:"0 2px"}}>‹</button>
            <span style={{fontSize:11,color:"#94a3b8",minWidth:88,textAlign:"center",fontWeight:600}}>
              {weekOff===0?"This Week":weekOff===-1?"Last Week":`${Math.abs(weekOff)}w ago`}
            </span>
            <button onClick={()=>setWeekOff(o=>Math.min(0,o+1))} style={{background:"none",border:"none",cursor:weekOff===0?"default":"pointer",color:weekOff===0?D.border:D.muted,fontSize:16,lineHeight:1,padding:"0 2px"}}>›</button>
          </div>
          {/* discipline badge */}
          <div style={{display:"flex",alignItems:"center",gap:6,background:`${wl.color}18`,border:`1px solid ${wl.color}40`,borderRadius:8,padding:"5px 12px"}}>
            <span style={{fontSize:15}}>{wl.emoji}</span>
            <span style={{fontSize:13,fontWeight:700,color:wl.color}}>{wp.pct}%</span>
            <span style={{fontSize:11,color:D.muted,display:"none"}}>{wl.label}</span>
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div style={{display:"flex",flex:1,overflow:"hidden",height:"calc(100vh - 57px)"}}>

        {/* ════ LEFT: TIMETABLE ════ */}
        <div style={{flex:"0 0 58%",overflowY:"auto",borderRight:`1px solid ${D.border}`,background:D.surface}}>
          <div style={{padding:"16px 18px 8px",borderBottom:`1px solid ${D.border2}`}}>
            <div style={{fontFamily:"'Instrument Serif',serif",fontSize:18,color:D.text}}>Weekly Timetable</div>
            <div style={{fontSize:11,color:D.muted,marginTop:2}}>Click any day or cell to jump to its checklist →</div>
          </div>

          {/* Legend */}
          

          {/* Table */}
          <div style={{overflowX:"auto"}}>
            <table style={{borderCollapse:"collapse",width:"100%",minWidth:580,fontSize:10.5}}>
              <thead>
                <tr style={{background:D.card}}>
                  <th style={{padding:"8px 10px",textAlign:"left",color:D.muted,fontWeight:600,fontSize:10,borderBottom:`1px solid ${D.border}`,whiteSpace:"nowrap",minWidth:75}}>TIME</th>
                  {DAYS.map((d,i)=>(
                    <th key={d} onClick={()=>jumpTo(d)} style={{padding:"8px 5px",textAlign:"center",cursor:"pointer",fontWeight:700,fontSize:11,borderBottom:`1px solid ${D.border}`,color:activeDay===d?"#60a5fa":D.muted,background:activeDay===d?"rgba(96,165,250,0.08)":"transparent",transition:"all 0.15s",minWidth:72}}>
                      <div>{DAY_SHORT[i]}</div>
                      <div style={{fontSize:10,fontWeight:500,color:activeDay===d?"#60a5fa":D.subtle,marginTop:1}}>{dayProg(d).pct}%</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TIME_SLOTS.map(slot=>(
                  <tr key={slot} style={{borderBottom:`1px solid ${D.border}`}}>
                    <td style={{padding:"5px 10px",color:D.muted,fontWeight:600,fontSize:10,whiteSpace:"nowrap",verticalAlign:"middle",background:D.card,borderRight:`1px solid ${D.border}`}}>{slot}</td>
                    {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((dk,di)=>{
                      const dayName=DAYS[di];
                      const cell=TIMETABLE[slot]?.[dk];
                      if(!cell) return <td key={dk} style={{background:activeDay===dayName?"rgba(96,165,250,0.04)":"transparent"}}/>;
                      const [text,type]=cell;
                      const s=CS[type]||CS.break;
                      const isActive=activeDay===dayName;
                      return(
                        <td key={dk} onClick={()=>jumpTo(dayName)} style={{padding:"4px 4px",verticalAlign:"top",cursor:"pointer",background:isActive?"rgba(96,165,250,0.05)":D.surface,transition:"background 0.15s"}}>
                          <div style={{background:s.bg,border:`1px solid ${isActive?"rgba(96,165,250,0.3)":s.border}`,borderRadius:5,padding:"4px 5px",color:s.text,fontSize:10,fontWeight:600,lineHeight:1.3,minHeight:26,display:"flex",alignItems:"center",transition:"all 0.15s"}}>
                            {text}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

        {/* ════ RIGHT: CHECKER ════ */}
        <div style={{flex:"0 0 42%",overflowY:"auto",background:D.bg}}>
          {/* Tabs */}
          <div style={{display:"flex",borderBottom:`1px solid ${D.border}`,background:D.surface,position:"sticky",top:0,zIndex:10}}>
            {[["checklist","✅ Checklist"],["overview","📊 Overview"],["history","📈 History"]].map(([t,label])=>(
              <button key={t} onClick={()=>setRTab(t)} style={{flex:1,padding:"12px 4px",border:"none",background:"transparent",cursor:"pointer",fontSize:12,fontWeight:700,fontFamily:"inherit",color:rTab===t?"#60a5fa":D.muted,borderBottom:rTab===t?"2px solid #3b82f6":"2px solid transparent",transition:"all 0.15s"}}>
                {label}
              </button>
            ))}
          </div>

          <div style={{padding:"16px"}}>

            {/* ── CHECKLIST ── */}
            {rTab==="checklist"&&(
              <div>
                {/* Day pills */}
                <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:14}}>
                  {DAYS.map((d,i)=>{
                    const p=dayProg(d),l=getLevel(p.pct);
                    return(
                      <button key={d} onClick={()=>setActiveDay(d)} style={{padding:"5px 10px",borderRadius:7,border:`1px solid ${activeDay===d?"#3b82f6":D.border}`,background:activeDay===d?"rgba(59,130,246,0.12)":D.card,cursor:"pointer",fontFamily:"inherit",fontSize:11,fontWeight:700,color:activeDay===d?"#60a5fa":D.muted,transition:"all 0.15s"}}>
                        {DAY_SHORT[i]}
                        <span style={{marginLeft:5,color:p.pct===100?"#34d399":l.color,fontSize:10}}>{p.pct}%</span>
                      </button>
                    );
                  })}
                </div>

                {/* Day header */}
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                  <div style={{fontFamily:"'Instrument Serif',serif",fontSize:22,color:D.text}}>{activeDay}</div>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:12,color:D.muted}}>{dayProg(activeDay).done}/{dayProg(activeDay).total}</span>
                    <div style={{background:`${getLevel(dayProg(activeDay).pct).color}20`,color:getLevel(dayProg(activeDay).pct).color,padding:"3px 10px",borderRadius:20,fontSize:12,fontWeight:700}}>
                      {dayProg(activeDay).pct}% {getLevel(dayProg(activeDay).pct).emoji}
                    </div>
                  </div>
                </div>
                <div style={{marginBottom:14}}><Bar pct={dayProg(activeDay).pct} color={getLevel(dayProg(activeDay).pct).color} h={5}/></div>

                {/* Items */}
                <div style={{display:"flex",flexDirection:"column",gap:7}}>
                  {SCHEDULE[activeDay].map((item,idx)=>{
                    const done=isDone(item.id);
                    return(
                      <div key={item.id} onClick={()=>toggle(item.id)}
                        style={{display:"flex",alignItems:"center",gap:11,background:done?`${item.color}0f`:D.card,border:`1px solid ${done?item.color+"35":D.border}`,borderRadius:10,padding:"11px 13px",cursor:"pointer",transition:"all 0.2s",userSelect:"none",animation:`fadeUp 0.25s ease ${idx*0.03}s both`}}>
                        {/* checkbox */}
                        <div style={{width:20,height:20,borderRadius:6,flexShrink:0,border:`2px solid ${done?item.color:D.border2}`,background:done?item.color:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s"}}>
                          {done&&<svg width="11" height="8" viewBox="0 0 11 8" fill="none"><path d="M1 4L4 7L10 1" stroke={D.bg} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                        </div>
                        {/* text */}
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{fontSize:13,fontWeight:600,color:done?D.muted:D.text,textDecoration:done?"line-through":"none",transition:"all 0.2s"}}>{item.label}</div>
                          <div style={{fontSize:10,color:D.subtle,marginTop:1}}>{item.sub}</div>
                        </div>
                        {/* badge */}
                        <div style={{flexShrink:0,fontSize:9,fontWeight:700,padding:"2px 7px",borderRadius:5,background:`${item.color}18`,color:item.color,letterSpacing:"0.05em",opacity:done?0.4:1}}>{item.type}</div>
                      </div>
                    );
                  })}
                </div>

                {dayProg(activeDay).pct===100&&(
                  <div style={{marginTop:16,textAlign:"center",padding:16,background:"rgba(52,211,153,0.08)",border:"1px solid rgba(52,211,153,0.25)",borderRadius:12}}>
                    <div style={{fontSize:28,marginBottom:4}}>🏆</div>
                    <div style={{fontFamily:"'Instrument Serif',serif",fontSize:17,color:"#34d399"}}>Perfect {activeDay.slice(0,3)}!</div>
                    <div style={{fontSize:11,color:D.muted,marginTop:3}}>100% done. TUM would be proud.</div>
                  </div>
                )}
              </div>
            )}

            {/* ── OVERVIEW ── */}
            {rTab==="overview"&&(
              <div>
                {/* Week summary */}
                <div style={{background:D.card,border:`1px solid ${D.border}`,borderRadius:14,padding:16,marginBottom:14,display:"flex",alignItems:"center",gap:16}}>
                  <div style={{position:"relative",flexShrink:0}}>
                    <Ring pct={wp.pct} size={76} stroke={8} color={wl.color}/>
                    <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <div style={{fontFamily:"'Instrument Serif',serif",fontSize:18,color:wl.color,lineHeight:1}}>{wp.pct}%</div>
                    </div>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:3}}>
                      <span style={{fontSize:20}}>{wl.emoji}</span>
                      <span style={{fontFamily:"'Instrument Serif',serif",fontSize:17,color:wl.color}}>{wl.label}</span>
                    </div>
                    <div style={{fontSize:11,color:D.muted,marginBottom:8}}>{wp.done} / {wp.total} tasks this week</div>
                    <Bar pct={wp.pct} color={wl.color} h={5}/>
                  </div>
                </div>

                {/* Day cards */}
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
                  {DAYS.map(d=>{
                    const p=dayProg(d),l=getLevel(p.pct);
                    return(
                      <div key={d} onClick={()=>jumpTo(d)} style={{background:D.card,border:`1px solid ${activeDay===d?"#3b82f6":D.border}`,borderRadius:10,padding:12,cursor:"pointer",transition:"all 0.15s"}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                          <div style={{fontWeight:700,fontSize:13,color:D.text}}>{d.slice(0,3)}</div>
                          <div style={{fontSize:15}}>{l.emoji}</div>
                        </div>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                          <Ring pct={p.pct} size={38} stroke={5} color={p.pct===100?"#34d399":l.color}/>
                          <div>
                            <div style={{fontFamily:"'Instrument Serif',serif",fontSize:18,color:p.pct===100?"#34d399":l.color,lineHeight:1}}>{p.pct}%</div>
                            <div style={{fontSize:10,color:D.muted}}>{p.done}/{p.total}</div>
                          </div>
                        </div>
                        <Bar pct={p.pct} color={p.pct===100?"#34d399":l.color} h={4}/>
                      </div>
                    );
                  })}
                </div>

                {/* Category breakdown */}
                <div style={{background:D.card,border:`1px solid ${D.border}`,borderRadius:12,padding:14}}>
                  <div style={{fontWeight:700,fontSize:13,color:D.text,marginBottom:12}}>Category Breakdown</div>
                  {["CLASS","LAB","DSA","GATE","GRE","MS","PROJECT","STUDY","GERMAN"].map(type=>{
                    const all=DAYS.flatMap(d=>SCHEDULE[d].filter(i=>i.type===type));
                    if(!all.length) return null;
                    const done=all.filter(i=>isDone(i.id)).length;
                    const pct=Math.round((done/all.length)*100);
                    const col=all[0].color;
                    return(
                      <div key={type} style={{marginBottom:10}}>
                        <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                          <span style={{fontSize:11,fontWeight:700,color:col}}>{type}</span>
                          <span style={{fontSize:11,color:D.muted}}>{done}/{all.length} · {pct}%</span>
                        </div>
                        <Bar pct={pct} color={col} h={5}/>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── HISTORY ── */}
            {rTab==="history"&&(
              <div>
                <div style={{fontFamily:"'Instrument Serif',serif",fontSize:18,color:D.text,marginBottom:14}}>Discipline History</div>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {[{wk:weekKey,done:wp.done,total:wp.total,pct:wp.pct,label:"This Week"},...pastWeeks].map(({wk,done,total,pct,label})=>{
                    const l=getLevel(pct);
                    return(
                      <div key={wk} style={{background:D.card,border:`1px solid ${D.border}`,borderRadius:12,padding:"13px 15px",display:"flex",alignItems:"center",gap:14}}>
                        <Ring pct={pct} size={48} stroke={6} color={l.color}/>
                        <div style={{flex:1}}>
                          <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                            <span style={{fontWeight:700,fontSize:14,color:D.text}}>{label}</span>
                            <span style={{fontSize:10,color:D.subtle}}>{wk}</span>
                          </div>
                          <div style={{fontSize:11,color:D.muted,marginBottom:6}}>{done}/{total} tasks · {l.emoji} {l.label}</div>
                          <Bar pct={pct} color={l.color} h={4}/>
                        </div>
                        <div style={{background:`${l.color}18`,color:l.color,fontFamily:"'Instrument Serif',serif",fontSize:24,padding:"6px 12px",borderRadius:10,flexShrink:0}}>{pct}%</div>
                      </div>
                    );
                  })}
                </div>

                <div style={{marginTop:16,background:"rgba(59,130,246,0.07)",border:"1px solid rgba(59,130,246,0.2)",borderRadius:12,padding:16,textAlign:"center"}}>
                  <div style={{fontSize:24,marginBottom:6}}>🎯</div>
                  <div style={{fontFamily:"'Instrument Serif',serif",fontSize:15,color:"#60a5fa",marginBottom:4}}>
                    {wp.pct>=80?"On fire this week. Keep the streak going.":wp.pct>=50?"Solid. Push it over 80% next week.":wp.pct>=20?"Progress is progress. Build the habit.":"Start with just 2 tasks today. That's it."}
                  </div>
                  <div style={{fontSize:11,color:D.muted}}>TUM won't wait. Neither should you.</div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:none; } }
        * { box-sizing:border-box; }
        ::-webkit-scrollbar { width:4px; height:4px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:#1e293b; border-radius:4px; }
        button:focus { outline:none; }
      `}</style>
    </div>
  );
}