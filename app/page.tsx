"use client";
import { useEffect, useRef, useState } from "react";

/* ── EXACT THEME from lib/theme.ts ──────────── */
const T = {
  bg: '#0B0B0F',
  surface: '#141419',
  surfaceBorder: '#1E1E26',
  elevated: '#1C1C24',
  primary: '#7C5CFC',
  textPrimary: '#FFFFFF',
  textSecondary: '#8F8F9D',
  textTertiary: '#55555F',
  success: '#34D399',
  error: '#F87171',
  warning: '#FBBF24',
  orange: '#FB923C',
  cardBg: '#141419',
  cardBorder: '#1E1E26',
  barEmpty: '#1C1C2C',
};

/* ── SCROLL REVEAL ──────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } }),
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal,.reveal-left,.reveal-right,.reveal-scale").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ── CURSOR ─────────────────────────────────── */
function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf: number, tx = -200, ty = -200, rx = -200, ry = -200;
    const move = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; if (!show) setShow(true); };
    const tick = () => {
      rx += (tx-rx)*0.15; ry += (ty-ry)*0.15;
      if (dot.current) { dot.current.style.left=tx+"px"; dot.current.style.top=ty+"px"; }
      if (ring.current) { ring.current.style.left=rx+"px"; ring.current.style.top=ry+"px"; }
      raf = requestAnimationFrame(tick);
    };
    const over = (e: MouseEvent) => {
      ring.current?.classList[(e.target as HTMLElement).closest("a,button,[data-hover]")?"add":"remove"]("expand");
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    raf = requestAnimationFrame(tick);
    return () => { document.removeEventListener("mousemove",move); document.removeEventListener("mouseover",over); cancelAnimationFrame(raf); };
  }, [show]);
  if (!show) return null;
  return <><div ref={dot} className="cursor-dot"/><div ref={ring} className="cursor-ring"/></>;
}

/* ── MARK SVG ───────────────────────────────── */
function Mark({ size=20, color="#fff", opacity=1 }: { size?: number; color?: string; opacity?: number }) {
  const rows = [{x:13.5,y:12,w:9,h:76},{x:18,y:11.5,w:36,h:9},{x:18,y:25.5,w:56,h:9},{x:18,y:39.5,w:64,h:9},{x:18,y:53.5,w:56,h:9},{x:18,y:67.5,w:36,h:9}];
  const ops = [1,.55,.64,.73,.82,.91];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} style={{opacity}}>
      {rows.map((r,i) => <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx="4.5" fill={color} opacity={ops[i]}/>)}
    </svg>
  );
}

/* ── PHONE ──────────────────────────────────── */
function Phone({ children, glow }: { children: React.ReactNode; glow?: boolean }) {
  return (
    <div className="phone phone-hero" style={glow?{boxShadow:`0 0 80px rgba(124,92,252,0.22), 0 60px 120px rgba(0,0,0,0.85)`}:undefined}>
      <div className="phone-notch"/>
      <div className="phone-edge"/>
      <div style={{width:"100%",height:"100%",overflow:"hidden"}}>{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   TODAY SCREEN — pixel-perfect match to Displyn
═══════════════════════════════════════════════ */
function TodayScreen() {
  /* Exact data structure from the app */
  const bars = [
    {rate:65},{rate:88},{rate:40},{rate:100},{rate:72},{rate:0},{rate:80}
  ];
  const tasks = [
    {title:"Morning run",tag:"Health",tagColor:T.success,done:true,priority:true},
    {title:"Finish client proposal",tag:"Work",tagColor:"#60A5FA",done:false,priority:true},
    {title:"Read 30 minutes",tag:"Growth",tagColor:T.orange,done:false,priority:false},
  ];
  /* Exact health logic from getHealthLabel() */
  const avgRate = Math.round(bars.filter(b=>b.rate>0).reduce((a,b)=>a+b.rate,0)/bars.filter(b=>b.rate>0).length);
  const health = avgRate>=80?{label:"Healthy",color:T.success}:avgRate>=50?{label:"Needs Work",color:T.warning}:{label:"Critical",color:T.error};
  return (
    <div style={{width:"100%",height:"100%",background:T.bg,display:"flex",flexDirection:"column",fontFamily:"system-ui,-apple-system,sans-serif",overflowY:"auto"}}>
      {/* ─── HEADER ─── */}
      <div style={{background:T.bg,padding:"34px 20px 18px"}}>
        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:12}}>
          <div style={{flex:1}}>
            <div style={{fontSize:10,fontWeight:600,color:T.textTertiary,letterSpacing:1.5,textTransform:"uppercase",marginBottom:4}}>
              WEDNESDAY, MAY 6
            </div>
            {/* Exact: headerTitle then headerName on separate lines */}
            <div style={{fontSize:28,fontWeight:800,color:T.textPrimary,letterSpacing:-1,lineHeight:1.1}}>Good Evening,</div>
            <div style={{fontSize:28,fontWeight:800,color:T.primary,letterSpacing:-1,lineHeight:1.1}}>Derek ✨</div>
          </div>
          {/* Exact: greetingIconBox with sparkles icon */}
          <div style={{width:40,height:40,borderRadius:13,background:T.elevated,border:`1px solid ${T.surfaceBorder}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>✨</div>
        </div>
        {/* Exact: greetingRow with task count */}
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{flex:1,height:3,background:T.barEmpty,borderRadius:2,overflow:"hidden"}}>
            <div style={{height:"100%",width:"33%",background:T.primary,borderRadius:2}}/>
          </div>
          <span style={{fontSize:11,fontWeight:700,color:T.textTertiary}}>1/3 tasks done</span>
        </div>
      </div>

      {/* ─── MOMENTUM CARD ─── exact styles from makeStyles */}
      <div style={{margin:"0 16px 14px",background:T.cardBg,borderRadius:22,padding:"16px 18px",border:`1px solid ${T.cardBorder}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            {/* Exact: momentum icon + "MOMENTUM" label */}
            <div style={{width:14,height:14,background:T.textTertiary,borderRadius:2,opacity:0.5}}/>
            <span style={{fontSize:10,fontWeight:700,color:T.textTertiary,letterSpacing:1,textTransform:"uppercase"}}>Momentum</span>
          </div>
          {/* Exact: healthBadge with colored dot */}
          <div style={{display:"flex",alignItems:"center",gap:5,background:T.elevated,padding:"3px 10px",borderRadius:20}}>
            <div style={{width:6,height:6,borderRadius:3,background:health.color}}/>
            <span style={{fontSize:10,fontWeight:700,color:health.color}}>{health.label}</span>
          </div>
        </div>
        {/* Exact barsRow: height 56, barTrack 16px wide, 36px tall */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",height:56,gap:4}}>
          {bars.map((b,i) => (
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
              <div style={{width:"100%",height:36,background:T.barEmpty,borderRadius:8,overflow:"hidden",display:"flex",alignItems:"flex-end"}}>
                <div style={{width:"100%",borderRadius:8,background:T.primary,opacity:b.rate===0?0.15:b.rate>=50?1:0.4,height:`${Math.max(b.rate,8)}%`}}/>
              </div>
              {/* Exact: barLabel shows rate number */}
              <span style={{fontSize:9,color:T.textTertiary,fontWeight:500}}>{b.rate}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ─── SECTION LABEL ─── */}
      <div style={{padding:"0 20px 8px"}}>
        <span style={{fontSize:11,fontWeight:700,color:T.textTertiary,letterSpacing:1,textTransform:"uppercase"}}>⚡ Priority Tasks</span>
      </div>

      {/* ─── TASK CARDS ─── exact taskCard styles */}
      <div style={{padding:"0 16px",display:"flex",flexDirection:"column",gap:8}}>
        {tasks.map((t,i) => (
          <div key={i} style={{background:t.done?"rgba(255,255,255,0.02)":T.cardBg,borderRadius:18,padding:"10px 12px",border:`1px solid ${t.done?"rgba(255,255,255,0.04)":T.cardBorder}`,display:"flex",alignItems:"center",gap:10,opacity:t.done?0.55:1}}>
            {/* Tag color strip on left */}
            <div style={{width:3,height:36,borderRadius:2,background:t.tagColor,flexShrink:0}}/>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:13,fontWeight:600,color:t.done?T.textTertiary:T.textPrimary,textDecoration:t.done?"line-through":"none",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.title}</div>
              <div style={{fontSize:10,color:T.textSecondary,marginTop:2}}>{t.tag}</div>
            </div>
            {/* Done button - exact doneButton style */}
            <div style={{width:28,height:28,borderRadius:14,border:`1.5px solid ${t.done?T.primary:"rgba(255,255,255,0.15)"}`,background:t.done?T.primary:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              {t.done&&<svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.8 3L10 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            </div>
          </div>
        ))}
      </div>

      {/* ─── VOICE/INPUT BAR ─── */}
      <div style={{margin:"12px 16px 16px",background:`linear-gradient(135deg,${T.primary},#9B7FFF)`,borderRadius:20,padding:"11px 16px",display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:34,height:34,borderRadius:17,background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🎙</div>
        <div>
          <div style={{fontSize:12,fontWeight:600,color:"rgba(255,255,255,0.9)"}}>Add with voice</div>
          <div style={{fontSize:10,color:"rgba(255,255,255,0.55)"}}>Speak a task to Nyla...</div>
        </div>
        <div style={{marginLeft:"auto",width:28,height:28,borderRadius:14,background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ANALYTICS SCREEN — exact Displyn analytics tab
═══════════════════════════════════════════════ */
function AnalyticsScreen() {
  const tags = [
    {tag:"Health",pct:82,color:T.primary},
    {tag:"Work",pct:65,color:"#60A5FA"},
    {tag:"Learning",pct:91,color:T.success},
    {tag:"Personal",pct:48,color:T.warning},
  ];
  return (
    <div style={{width:"100%",height:"100%",background:T.bg,display:"flex",flexDirection:"column",fontFamily:"system-ui,sans-serif",overflowY:"auto"}}>
      {/* Header — matches analytics.tsx header */}
      <div style={{padding:"34px 20px 14px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:22,fontWeight:800,color:T.textPrimary,letterSpacing:-0.5}}>Analytics</span>
        <div style={{background:T.surface,border:`1px solid ${T.surfaceBorder}`,borderRadius:12,padding:"5px 12px",display:"flex",alignItems:"center",gap:6}}>
          <span style={{fontSize:12,color:T.textSecondary}}>📅</span>
          <span style={{fontSize:11,fontWeight:500,color:T.textSecondary}}>May 2026</span>
          <span style={{fontSize:9,color:T.textTertiary}}>▾</span>
        </div>
      </div>

      {/* Streak Card — exact streakCard style */}
      <div style={{margin:"0 16px 12px",background:`linear-gradient(135deg,rgba(124,92,252,0.15),rgba(124,92,252,0.04))`,border:"1px solid rgba(124,92,252,0.25)",borderRadius:22,padding:"14px 18px",display:"flex",alignItems:"center",gap:12}}>
        <span style={{fontSize:34}}>🔥</span>
        <div>
          <div style={{fontSize:36,fontWeight:900,color:T.primary,lineHeight:1,letterSpacing:-1}}>17</div>
          <div style={{fontSize:11,color:T.textSecondary,marginTop:2}}>day streak!</div>
        </div>
        <div style={{marginLeft:"auto",textAlign:"right"}}>
          <div style={{fontSize:28,fontWeight:900,color:T.textPrimary,lineHeight:1,letterSpacing:-0.5}}>82%</div>
          <div style={{fontSize:10,color:T.textSecondary,marginTop:2}}>completion rate</div>
        </div>
        <div style={{width:36,height:36,borderRadius:18,background:"rgba(255,255,255,0.06)",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={T.textTertiary} strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16,6 12,2 8,6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
        </div>
      </div>

      {/* Task by Tag — exact tagBreakdown card */}
      <div style={{margin:"0 16px 12px",background:T.surface,borderRadius:20,padding:"14px 16px",border:`1px solid ${T.surfaceBorder}`}}>
        <div style={{fontSize:10,fontWeight:700,color:T.textTertiary,letterSpacing:1,textTransform:"uppercase",marginBottom:12}}>Task by Tag · Behaviour</div>
        {tags.map((t,i) => (
          <div key={i} style={{marginBottom:8}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <div style={{width:7,height:7,borderRadius:"50%",background:t.color}}/>
                <span style={{fontSize:11,fontWeight:500,color:T.textSecondary}}>{t.tag}</span>
              </div>
              <span style={{fontSize:11,fontWeight:700,color:T.textPrimary}}>{t.pct}%</span>
            </div>
            <div style={{height:5,background:T.barEmpty,borderRadius:3,overflow:"hidden"}}>
              <div style={{height:"100%",width:`${t.pct}%`,background:t.color,borderRadius:3}}/>
            </div>
          </div>
        ))}
      </div>

      {/* Productivity Heatmap */}
      <div style={{margin:"0 16px",background:T.surface,borderRadius:20,padding:"14px 16px",border:`1px solid ${T.surfaceBorder}`}}>
        <div style={{fontSize:10,fontWeight:700,color:T.textTertiary,letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Peak Productivity Times</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(12,1fr)",gap:3}}>
          {Array.from({length:24},(_,i) => {
            const v = i>=8&&i<=11?0.9:i>=14&&i<=17?0.75:i>=20&&i<=22?0.5:i>=6&&i<=7?0.3:0.05;
            return <div key={i} style={{height:20,borderRadius:4,background:`rgba(124,92,252,${v})`}}/>;
          })}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
          {["12a","6a","12p","6p"].map(t=><span key={t} style={{fontSize:8,color:T.textTertiary,fontFamily:"monospace"}}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   NYLA SCREEN — exact chat UI
═══════════════════════════════════════════════ */
function NylaScreen() {
  return (
    <div style={{width:"100%",height:"100%",background:T.bg,display:"flex",flexDirection:"column",fontFamily:"system-ui,sans-serif"}}>
      <div style={{padding:"34px 16px 12px",borderBottom:`1px solid ${T.surfaceBorder}`,display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:36,height:36,borderRadius:18,background:T.primary,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:15,color:"#fff"}}>N</div>
        <div style={{flex:1}}>
          <div style={{fontSize:14,fontWeight:700,color:T.textPrimary}}>Nyla</div>
          <div style={{display:"flex",alignItems:"center",gap:4}}>
            <div style={{width:5,height:5,borderRadius:3,background:T.success}}/>
            <span style={{fontSize:10,color:T.success}}>Online</span>
          </div>
        </div>
      </div>
      <div style={{flex:1,padding:"12px 14px",display:"flex",flexDirection:"column",gap:9,overflow:"hidden"}}>
        {[
          {from:"user",time:"Mon 9:14 AM",msg:"I'll go to the gym after work today"},
          {from:"user",time:"Tue 8:02 AM",msg:"Skipping today, going tomorrow"},
          {from:"user",time:"Wed 11:47 PM",msg:"Mark gym done ✓"},
        ].map((m,i) => (
          <div key={i} style={{alignSelf:"flex-end",maxWidth:"82%"}}>
            <div style={{fontSize:9,color:T.textTertiary,marginBottom:3,textAlign:"right",fontFamily:"monospace"}}>{m.time}</div>
            <div style={{background:`rgba(124,92,252,0.15)`,border:`1px solid rgba(124,92,252,0.2)`,borderRadius:"16px 16px 4px 16px",padding:"9px 12px"}}>
              <div style={{fontSize:11,color:T.textPrimary,lineHeight:1.5}}>{m.msg}</div>
            </div>
          </div>
        ))}
        <div style={{alignSelf:"flex-start",maxWidth:"90%"}}>
          <div style={{fontSize:9,color:T.primary,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:4,fontFamily:"monospace"}}>● Nyla</div>
          <div style={{background:T.surface,border:`1px solid ${T.surfaceBorder}`,borderRadius:"4px 16px 16px 16px",padding:"10px 12px"}}>
            <div style={{fontSize:10.5,color:T.textSecondary,lineHeight:1.65}}>Gym scheduled ×4. Showed up ×1. You marked Wednesday done at 11:47 PM — no activity logged. The 5–7 PM window is where your intentions die. Every week.</div>
          </div>
        </div>
      </div>
      <div style={{padding:"0 14px 14px"}}>
        <div style={{background:T.surface,border:`1px solid ${T.surfaceBorder}`,borderRadius:18,padding:"9px 13px",display:"flex",alignItems:"center",gap:8}}>
          <span style={{flex:1,fontSize:12,color:T.textTertiary}}>Message Nyla...</span>
          <div style={{width:28,height:28,borderRadius:14,background:T.primary,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>🎙</div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PROFILE SCREEN — exact profile tab
═══════════════════════════════════════════════ */
function ProfileScreen() {
  const tones = ["Soft Coach","Strict Mentor","Savage","Comedic"];
  const accentColors = ["#7C5CFC","#EC4899","#F59E0B","#22C55E","#06B6D4","#EF4444"];
  return (
    <div style={{width:"100%",height:"100%",background:T.bg,display:"flex",flexDirection:"column",fontFamily:"system-ui,sans-serif",overflowY:"auto"}}>
      <div style={{padding:"34px 20px 20px"}}>
        <div style={{fontSize:22,fontWeight:800,color:T.textPrimary,letterSpacing:-0.5,marginBottom:20}}>Profile</div>
        {/* Avatar circle with emoji + name */}
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,marginBottom:22}}>
          <div style={{width:70,height:70,borderRadius:35,background:T.primary,display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,border:`3px solid rgba(124,92,252,0.3)`}}>🎯</div>
          <div style={{fontSize:16,fontWeight:700,color:T.textPrimary}}>Derek Williams</div>
          <div style={{fontSize:11,color:T.textSecondary}}>derek@email.com</div>
          <div style={{display:"flex",gap:6}}>
            <div style={{background:`rgba(124,92,252,0.15)`,border:`1px solid rgba(124,92,252,0.25)`,borderRadius:20,padding:"4px 12px",fontSize:11,fontWeight:700,color:T.primary}}>PRO ✓</div>
          </div>
        </div>
        {/* Stats row */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:18}}>
          {[{v:"17",l:"Streak"},{v:"82%",l:"Completion"},{v:"248",l:"Tasks"}].map((s,i)=>(
            <div key={i} style={{background:T.surface,borderRadius:14,padding:"10px 0",textAlign:"center",border:`1px solid ${T.surfaceBorder}`}}>
              <div style={{fontSize:18,fontWeight:800,color:T.primary,letterSpacing:-0.5}}>{s.v}</div>
              <div style={{fontSize:9,color:T.textTertiary,marginTop:2}}>{s.l}</div>
            </div>
          ))}
        </div>
        {/* Notification tone */}
        <div style={{background:T.surface,border:`1px solid ${T.surfaceBorder}`,borderRadius:16,padding:"12px 14px",marginBottom:8,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:11,color:T.textTertiary,marginBottom:2}}>Notification Tone</div>
            <div style={{fontSize:13,fontWeight:600,color:T.textPrimary}}>Strict Mentor</div>
          </div>
          <span style={{fontSize:14}}>🎯</span>
        </div>
        {/* Accent colours */}
        <div style={{background:T.surface,border:`1px solid ${T.surfaceBorder}`,borderRadius:16,padding:"12px 14px",marginBottom:8}}>
          <div style={{fontSize:11,color:T.textTertiary,marginBottom:10}}>Accent Colour</div>
          <div style={{display:"flex",gap:8}}>
            {accentColors.map((c,i)=>(
              <div key={i} style={{width:26,height:26,borderRadius:13,background:c,border:i===0?`2px solid white`:"2px solid transparent"}}/>
            ))}
          </div>
        </div>
        {/* Settings rows */}
        {[{icon:"🌙",label:"Dark Mode",val:"On"},{icon:"🔔",label:"Notifications",val:"On"},{icon:"🔒",label:"Privacy",val:""}].map((r,i)=>(
          <div key={i} style={{background:T.surface,border:`1px solid ${T.surfaceBorder}`,borderRadius:16,padding:"12px 14px",marginBottom:8,display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:18}}>{r.icon}</span>
            <span style={{flex:1,fontSize:13,fontWeight:500,color:T.textPrimary}}>{r.label}</span>
            <span style={{fontSize:11,color:T.textSecondary}}>{r.val}</span>
            <span style={{fontSize:14,color:T.textTertiary}}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── NAV ────────────────────────────────────── */
function Nav() {
  const [sc, setSc] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setSc(window.scrollY > 60);
    window.addEventListener("scroll",fn); return () => window.removeEventListener("scroll",fn);
  }, []);
  return (
    <header style={{position:"fixed",top:0,left:0,right:0,zIndex:50,transition:"all 0.4s",background:sc?"rgba(11,11,15,0.9)":"transparent",backdropFilter:sc?"blur(24px)":"none",borderBottom:sc?"1px solid rgba(255,255,255,0.05)":"none"}}>
      <div style={{maxWidth:1200,margin:"0 auto",height:62,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 clamp(20px,4vw,48px)"}}>
        <a href="#" data-hover="" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none",cursor:"none"}}>
          <div style={{width:33,height:33,background:T.primary,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",padding:7}}><Mark size={19}/></div>
          <span style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:17,color:"#fff",letterSpacing:-0.5}}>Displyn</span>
        </a>
        <nav className="nav-links" style={{alignItems:"center",gap:32}}>
          {[["#truth","The Truth"],["#nyla","Nyla"],["#features","Features"],["#download","Download"]].map(([h,l])=>(
            <a key={h} href={h} data-hover="" style={{fontSize:13,color:"rgba(255,255,255,0.42)",textDecoration:"none",fontWeight:500,transition:"color 0.2s",cursor:"none"}}
              onMouseEnter={e=>(e.currentTarget.style.color="#fff")} onMouseLeave={e=>(e.currentTarget.style.color="rgba(255,255,255,0.42)")}>{l}</a>
          ))}
        </nav>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <a href="#download" data-hover="" className="nav-cta" style={{background:T.primary,color:"#fff",fontSize:13,fontWeight:600,padding:"10px 22px",borderRadius:100,textDecoration:"none",cursor:"none",transition:"background 0.2s"}}
            onMouseEnter={e=>(e.currentTarget.style.background="#9B7FFF")} onMouseLeave={e=>(e.currentTarget.style.background=T.primary)}>Get the App</a>
          <button className="nav-hamburger" onClick={()=>setOpen(!open)} data-hover="" style={{background:"none",border:"none",color:"rgba(255,255,255,0.6)",cursor:"none",padding:4}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d={open?"M18 6L6 18M6 6l12 12":"M4 6h16M4 12h16M4 18h16"} strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div style={{background:"rgba(11,11,15,0.97)",backdropFilter:"blur(24px)",borderTop:"1px solid rgba(255,255,255,0.05)",padding:"24px clamp(20px,4vw,48px) 32px"}}>
          {[["#truth","The Truth"],["#nyla","Nyla"],["#features","Features"],["#download","Download"]].map(([h,l])=>(
            <a key={h} href={h} onClick={()=>setOpen(false)} style={{display:"block",fontSize:22,fontWeight:700,color:"rgba(255,255,255,0.75)",textDecoration:"none",marginBottom:24,cursor:"none",fontFamily:"Syne,sans-serif"}}>{l}</a>
          ))}
          <a href="#download" onClick={()=>setOpen(false)} style={{display:"inline-flex",alignItems:"center",background:T.primary,color:"#fff",fontSize:14,fontWeight:600,padding:"13px 28px",borderRadius:100,textDecoration:"none",cursor:"none"}}>Get the App</a>
        </div>
      )}
    </header>
  );
}

function Tag({children}:{children:React.ReactNode}) {
  return (
    <div style={{display:"inline-flex",alignItems:"center",gap:10,fontFamily:"DM Mono,monospace",fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase",color:"rgba(155,127,255,0.9)",marginBottom:26}}>
      <span style={{width:22,height:1,background:T.primary,opacity:0.6,display:"block"}}/>
      {children}
      <span style={{width:22,height:1,background:T.primary,opacity:0.6,display:"block"}}/>
    </div>
  );
}

export default function Home() {
  useScrollReveal();
  return (
    <div className="noise">
      <Cursor/>
      <Nav/>

      {/* ═══ HERO ══════════════════════════════ */}
      <section className="hero-pad" style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:"40%",left:"50%",transform:"translate(-50%,-50%)",width:"min(700px,90vw)",height:500,background:`radial-gradient(ellipse,rgba(124,92,252,0.18) 0%,transparent 65%)`,filter:"blur(60px)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",top:"10%",right:"5%",opacity:0.03,pointerEvents:"none"}} className="float hero-phones-side">
          <Mark size={140} color="#9B7FFF"/>
        </div>
        <div className="reveal" style={{position:"relative",zIndex:2,display:"flex",flexDirection:"column",alignItems:"center"}}>
          <div className="line-tag" style={{marginBottom:28}}>Accountability · iOS & Android</div>
          <h1 className="display" style={{fontSize:"clamp(52px,10vw,128px)",color:"#fff",marginBottom:12,maxWidth:"min(860px,95vw)"}}>
            You know what<br/>
            <span style={{background:`linear-gradient(135deg,${T.primary},#B39DFF)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>to do.</span>
          </h1>
          <p className="display" style={{fontSize:"clamp(20px,3.5vw,48px)",color:"rgba(255,255,255,0.2)",marginBottom:0}}>{"You're just not doing it."}</p>
          <p style={{fontSize:"clamp(14px,1.8vw,17px)",color:"rgba(255,255,255,0.42)",maxWidth:"min(440px,90vw)",lineHeight:1.8,margin:"28px auto 44px"}}>
            Displyn tracks what you <em>actually</em> do. Meet Nyla — the AI that {"won't"} let you lie to yourself.
          </p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center",marginBottom:72}}>
            <a href="#download" data-hover="" className="btn-solid" style={{cursor:"none"}}>
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              App Store
            </a>
            <a href="#download" data-hover="" className="btn-outline" style={{cursor:"none"}}>
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M3.18 23.76c.37.21.8.22 1.2.01l12.1-6.96-2.54-2.54-10.76 9.49zM.14 1.93C.06 2.14 0 2.38 0 2.66v18.68c0 .28.05.52.14.73l.07.07 10.46-10.46v-.25L.21 1.86l-.07.07zM20.35 10.13l-2.75-1.58-2.84 2.84 2.84 2.84 2.77-1.6c.79-.45.79-1.19-.02-1.5zM4.38.24L16.48 7.2 13.94 9.74 3.18.24C3.58.03 4.01.04 4.38.24z"/></svg>
              Google Play
            </a>
          </div>
        </div>
        <div className="reveal-scale" style={{display:"flex",alignItems:"flex-end",justifyContent:"center",gap:"clamp(10px,2vw,24px)",position:"relative",zIndex:2}}>
          <div style={{transform:"rotate(-8deg) translateY(18px)",opacity:0.45}} className="hero-phones-side float">
            <Phone><NylaScreen/></Phone>
          </div>
          <div className="float"><Phone glow><TodayScreen/></Phone></div>
          <div style={{transform:"rotate(8deg) translateY(18px)",opacity:0.45}} className="hero-phones-side float-delay">
            <Phone><AnalyticsScreen/></Phone>
          </div>
        </div>
      </section>

      {/* ═══ TICKER ════════════════════════════ */}
      <div style={{borderTop:"1px solid rgba(255,255,255,0.05)",borderBottom:"1px solid rgba(255,255,255,0.05)",background:"rgba(255,255,255,0.01)",overflow:"hidden",padding:"12px 0"}}>
        <div style={{display:"flex",gap:48,whiteSpace:"nowrap"}} className="marquee">
          {[...Array(3)].map((_,ri)=>
            ["Honest Analytics","Voice to Task","Streak Tracking","AI Insights","Behaviour Mirror","No Vanity Metrics","Daily Focus","Nyla AI"].map((item,i)=>(
              <div key={`${ri}-${i}`} style={{display:"inline-flex",alignItems:"center",gap:20,flexShrink:0}}>
                <span style={{fontSize:10.5,color:"rgba(255,255,255,0.18)",fontFamily:"DM Mono,monospace",letterSpacing:"0.15em",textTransform:"uppercase"}}>{item}</span>
                <Mark size={9} color={T.primary} opacity={0.35}/>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ═══ TRUTH ═════════════════════════════ */}
      <section id="truth" className="section-pad">
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div className="reveal" style={{marginBottom:72}}>
            <Tag>The Problem</Tag>
            <h2 className="display" style={{fontSize:"clamp(36px,6vw,88px)",color:"#fff",maxWidth:"min(780px,95vw)"}}>
              Most apps celebrate planning.{" "}
              <span style={{color:"rgba(255,255,255,0.22)"}}>None hold you accountable for what you</span>{" "}
              <span style={{background:`linear-gradient(135deg,${T.primary},#B39DFF)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>actually did.</span>
            </h2>
          </div>
          <div className="truth-grid">
            {[
              {n:"01",t:"Uncompleted tasks vanish.",d:"Most apps treat missed tasks like they never existed. Displyn records them permanently. After 1 hour, data is locked forever."},
              {n:"02",t:"Rescheduling isn't progress.",d:"You can reschedule the same task 6 times and feel productive. Displyn knows the difference. So does Nyla."},
              {n:"03",t:"Clean stats are lies.",d:"Delete tasks you didn't finish so your rate looks good? Displyn gives you 1 hour. After that — forever."},
            ].map((c,i)=>(
              <div key={i} className="reveal glow-hover" style={{transitionDelay:`${i*100}ms`,padding:"clamp(24px,3vw,44px) clamp(20px,3vw,36px)",background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.05)",cursor:"default"}}>
                <div style={{fontFamily:"DM Mono,monospace",fontSize:10,color:`${T.primary}55`,letterSpacing:"0.2em",marginBottom:16}}>{c.n} ─────</div>
                <h3 style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:"clamp(16px,1.8vw,20px)",color:"#fff",marginBottom:10,letterSpacing:-0.4}}>{c.t}</h3>
                <p style={{fontSize:13.5,color:"rgba(255,255,255,0.4)",lineHeight:1.75}}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NYLA ══════════════════════════════ */}
      <section id="nyla" className="section-pad" style={{background:"rgba(124,92,252,0.03)",borderTop:"1px solid rgba(255,255,255,0.04)",borderBottom:"1px solid rgba(255,255,255,0.04)",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:"50%",left:"55%",transform:"translate(-50%,-50%)",width:"min(600px,90vw)",height:600,background:`radial-gradient(circle,rgba(124,92,252,0.1) 0%,transparent 60%)`,filter:"blur(80px)",pointerEvents:"none"}}/>
        <div style={{maxWidth:1200,margin:"0 auto",position:"relative",zIndex:2}}>
          <div className="nyla-grid" style={{alignItems:"center"}}>
            <div className="reveal-left">
              <Tag>AI Agent</Tag>
              <h2 className="display" style={{fontSize:"clamp(34px,5.5vw,76px)",color:"#fff",marginBottom:22}}>
                Meet Nyla.<br/><span style={{color:"rgba(255,255,255,0.24)"}}>She won't<br/>sugarcoat it.</span>
              </h2>
              <p style={{fontSize:"clamp(14px,1.5vw,16px)",color:"rgba(255,255,255,0.42)",lineHeight:1.8,maxWidth:"min(460px,100%)",marginBottom:32}}>
                Nyla is your AI accountability agent. She reflects the patterns you {"can't"} see, the excuses you keep making, and the progress {"you're"} too hard on yourself to notice.
              </p>
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                {[
                  {q:"You've rescheduled this 6× in 3 weeks. At some point, rescheduling becomes the habit.",l:"Pattern Recognition"},
                  {q:"12 tasks this week — 9 added same-day. Productive. But avoiding your planned priorities.",l:"Behavioural Mirror"},
                  {q:"Day 8 you almost quit. You didn't. That's the real streak.",l:"Emotional Insight"},
                ].map((q,i)=>(
                  <div key={i} style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderLeft:`2px solid ${T.primary}99`,padding:"12px 16px",borderRadius:"0 11px 11px 0"}}>
                    <p style={{fontSize:12.5,color:"rgba(255,255,255,0.48)",lineHeight:1.65,fontStyle:"italic",marginBottom:5}}>{"\""+q.q+"\""}</p>
                    <span style={{fontFamily:"DM Mono,monospace",fontSize:9,color:`${T.primary}bb`,textTransform:"uppercase",letterSpacing:"0.15em"}}>{q.l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal-right" style={{display:"flex",justifyContent:"center"}}>
              <div style={{position:"relative"}}>
                <div style={{position:"absolute",inset:-40,background:`radial-gradient(circle,rgba(124,92,252,0.12) 0%,transparent 70%)`,filter:"blur(30px)",pointerEvents:"none"}}/>
                <div className="float"><Phone glow><NylaScreen/></Phone></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ══════════════════════════ */}
      <section id="features" className="section-pad">
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div className="reveal" style={{textAlign:"center",marginBottom:64}}>
            <Tag>Features</Tag>
            <h2 className="display" style={{fontSize:"clamp(34px,5vw,76px)",color:"#fff"}}>
              Built for people who<br/><span style={{color:"rgba(255,255,255,0.22)"}}>want the truth.</span>
            </h2>
          </div>
          {/* Row 1 — Today View */}
          <div className="feat-row-1" style={{gap:2,marginBottom:2}}>
            <div className="reveal-left glow-hover" style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.05)",padding:"clamp(28px,4vw,52px) clamp(24px,4vw,44px)",display:"flex",flexDirection:"column",justifyContent:"space-between",minHeight:340}}>
              <div>
                <div style={{fontSize:28,marginBottom:16}}>🎯</div>
                <h3 style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:"clamp(18px,2vw,22px)",color:"#fff",marginBottom:12,letterSpacing:-0.5}}>Today View</h3>
                <p style={{fontSize:13.5,color:"rgba(255,255,255,0.42)",lineHeight:1.8,marginBottom:20}}>Your execution dashboard. Nyla greets you, the momentum chart shows this week's truth, and AI-selected priority tasks tell you what actually matters — not what's loudest.</p>
                <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
                  {["Momentum chart","AI priorities","Time blocks","Daily focus from Nyla"].map(t=>(
                    <span key={t} style={{fontFamily:"DM Mono,monospace",fontSize:9.5,color:"rgba(255,255,255,0.28)",background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.06)",padding:"3px 10px",borderRadius:100}}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="reveal-right" style={{background:`rgba(124,92,252,0.05)`,border:`1px solid rgba(124,92,252,0.12)`,display:"flex",alignItems:"flex-end",justifyContent:"center",padding:"36px 0 0",overflow:"hidden",minHeight:320}}>
              <div className="phone" style={{borderRadius:"42px 42px 0 0",border:"1px solid rgba(255,255,255,0.1)",borderBottom:"none",height:460}}>
                <div className="phone-notch"/><TodayScreen/>
              </div>
            </div>
          </div>
          {/* Row 2 */}
          <div className="feat-row-2" style={{gap:2,marginBottom:2}}>
            {[
              {icon:"🎙",t:"Voice to Task",d:"Speak naturally. Displyn extracts multiple tasks. Automatic type detection. On-device processing."},
              {icon:"📊",t:"Honest Analytics",d:"Completion rate locked after 1 hour. Streaks only on scheduled days. Overdue escalates visually."},
              {icon:"🔮",t:"Nyla's Insights",d:"Weekly reflections from your real data. Strengths, blind spots, emotional patterns — and what to focus on."},
            ].map((f,i)=>(
              <div key={i} className="reveal glow-hover" style={{transitionDelay:`${i*80}ms`,background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.05)",padding:"clamp(26px,3vw,38px) clamp(22px,3vw,34px)"}}>
                <div style={{fontSize:26,marginBottom:13}}>{f.icon}</div>
                <h3 style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:"clamp(15px,1.6vw,19px)",color:"#fff",marginBottom:9,letterSpacing:-0.3}}>{f.t}</h3>
                <p style={{fontSize:13,color:"rgba(255,255,255,0.4)",lineHeight:1.75}}>{f.d}</p>
              </div>
            ))}
          </div>
          {/* Row 3 — Analytics + Share */}
          <div className="feat-row-3" style={{gap:2,marginBottom:2}}>
            <div className="reveal-left" style={{background:`rgba(124,92,252,0.04)`,border:`1px solid rgba(124,92,252,0.1)`,display:"flex",alignItems:"flex-end",justifyContent:"center",padding:"36px 0 0",overflow:"hidden",minHeight:340}}>
              <div className="phone" style={{borderRadius:"42px 42px 0 0",border:"1px solid rgba(255,255,255,0.1)",borderBottom:"none",height:420}}>
                <div className="phone-notch"/><AnalyticsScreen/>
              </div>
            </div>
            <div className="reveal-right glow-hover" style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.05)",padding:"clamp(28px,4vw,52px) clamp(24px,4vw,44px)",display:"flex",flexDirection:"column",justifyContent:"center"}}>
              <div style={{fontSize:28,marginBottom:16}}>📱</div>
              <h3 style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:"clamp(18px,2vw,22px)",color:"#fff",marginBottom:12,letterSpacing:-0.5}}>Share Your Progress. Honestly.</h3>
              <p style={{fontSize:13.5,color:"rgba(255,255,255,0.42)",lineHeight:1.8,marginBottom:22}}>Shareable cards for stories and feeds. Powered by real data. Your accent colour on every card. 5 card types, custom backgrounds.</p>
              <div style={{fontFamily:"DM Mono,monospace",fontSize:9,color:"rgba(255,255,255,0.2)",marginBottom:9,letterSpacing:"0.15em",textTransform:"uppercase"}}>10 Accent Colours</div>
              <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                {["#7C5CFC","#EC4899","#F59E0B","#22C55E","#06B6D4","#EF4444","#8B5CF6","#F97316","#14B8A6","#6366F1"].map(c=>(
                  <div key={c} style={{width:22,height:22,borderRadius:"50%",background:c}}/>
                ))}
              </div>
            </div>
          </div>
          {/* Row 4 — Profile */}
          <div className="feat-row-3" style={{gap:2}}>
            <div className="reveal-left glow-hover" style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.05)",padding:"clamp(28px,4vw,52px) clamp(24px,4vw,44px)",display:"flex",flexDirection:"column",justifyContent:"center"}}>
              <div style={{fontSize:28,marginBottom:16}}>🎨</div>
              <h3 style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:"clamp(18px,2vw,22px)",color:"#fff",marginBottom:12,letterSpacing:-0.5}}>Your Identity. Your Tone.</h3>
              <p style={{fontSize:13.5,color:"rgba(255,255,255,0.42)",lineHeight:1.8}}>{"Choose your notification tone — Soft Coach, Strict Mentor, Savage, or Comedic. Pick your accent. Track your real streak. Your profile is your accountability mirror."}</p>
            </div>
            <div className="reveal-right" style={{background:`rgba(124,92,252,0.04)`,border:`1px solid rgba(124,92,252,0.1)`,display:"flex",alignItems:"flex-end",justifyContent:"center",padding:"36px 0 0",overflow:"hidden",minHeight:320}}>
              <div className="phone" style={{borderRadius:"42px 42px 0 0",border:"1px solid rgba(255,255,255,0.1)",borderBottom:"none",height:440}}>
                <div className="phone-notch"/><ProfileScreen/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ COMPARISON ════════════════════════ */}
      <section className="section-pad" style={{background:"rgba(255,255,255,0.01)",borderTop:"1px solid rgba(255,255,255,0.04)"}}>
        <div style={{maxWidth:860,margin:"0 auto"}}>
          <div className="reveal" style={{textAlign:"center",marginBottom:52}}>
            <Tag>The Displyn Difference</Tag>
            <h2 className="display" style={{fontSize:"clamp(32px,5vw,60px)",color:"#fff"}}>See what changes.</h2>
          </div>
          {/* Desktop */}
          <div className="reveal" style={{border:"1px solid rgba(255,255,255,0.06)",borderRadius:16,overflow:"hidden"}}>
            <div style={{display:"grid",gridTemplateColumns:"1.8fr 1fr 1.1fr",background:"rgba(255,255,255,0.03)",borderBottom:"1px solid rgba(255,255,255,0.05)"}}>
              {["Scenario","Other Apps","Displyn"].map((h,i)=>(
                <div key={h} style={{padding:"12px 24px",fontFamily:"DM Mono,monospace",fontSize:9,color:i===2?`${T.primary}cc`:"rgba(255,255,255,0.2)",letterSpacing:"0.2em",textTransform:"uppercase"}}>{h}</div>
              ))}
            </div>
            {[
              ["Missed task","Disappears silently","Flagged. Nyla notices."],
              ["Delete a task","Gone forever","1 hour. Then locked."],
              ["Streak","Any activity","Scheduled days only"],
              ["AI","Generic quotes","Your data. Your patterns."],
              ["Overdue task","Just sits there","Yellow → Orange → Red"],
              ["Insights","You did 5 tasks!","5 today. Avoiding your plan."],
            ].map(([s,o,d],i)=>(
              <div key={i} style={{display:"grid",gridTemplateColumns:"1.8fr 1fr 1.1fr",borderBottom:i<5?"1px solid rgba(255,255,255,0.04)":"none",transition:"background 0.2s"}}
                onMouseEnter={e=>(e.currentTarget.style.background="rgba(255,255,255,0.015)")}
                onMouseLeave={e=>(e.currentTarget.style.background="transparent")}>
                <div style={{padding:"14px 24px",fontSize:13,fontWeight:600,color:"#fff"}}>{s}</div>
                <div style={{padding:"14px 24px",fontSize:12,color:"rgba(255,255,255,0.3)",lineHeight:1.4}}>{o}</div>
                <div style={{padding:"14px 24px",fontSize:12,color:"rgba(155,127,255,0.9)",fontWeight:500,lineHeight:1.4}}>{d}</div>
              </div>
            ))}
          </div>
          {/* Mobile */}
          <div className="reveal compare-mobile">
            {[
              ["Missed task","Disappears silently","Flagged. Nyla notices."],
              ["Delete a task","Gone forever","1 hour. Then locked."],
              ["Streak","Any activity","Scheduled days only"],
              ["AI","Generic quotes","Your data. Your patterns."],
              ["Overdue","Just sits there","Yellow → Orange → Red"],
            ].map(([s,o,d],i)=>(
              <div key={i} style={{background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",padding:"16px 18px",borderLeft:`2px solid ${T.primary}88`,borderRadius:"0 12px 12px 0"}}>
                <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:15,color:"#fff",marginBottom:8}}>{s}</div>
                <div style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                  <span style={{fontSize:12,color:"rgba(255,255,255,0.25)",flex:1,lineHeight:1.5}}>{o}</span>
                  <span style={{fontSize:11,color:"rgba(255,255,255,0.18)",flexShrink:0}}>→</span>
                  <span style={{fontSize:12,color:"rgba(155,127,255,0.9)",flex:1,lineHeight:1.5,fontWeight:500}}>{d}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DOWNLOAD ══════════════════════════ */}
      <section id="download" className="section-pad" style={{textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:"min(800px,90vw)",height:600,background:`radial-gradient(ellipse,rgba(124,92,252,0.14) 0%,transparent 60%)`,filter:"blur(80px)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",opacity:0.025,pointerEvents:"none"}}><Mark size={500} color="#9B7FFF"/></div>
        <div style={{position:"relative",zIndex:2}}>
          <div className="reveal">
            <Tag>Download Now</Tag>
            <h2 className="display" style={{fontSize:"clamp(40px,7vw,100px)",color:"#fff",marginBottom:18}}>
              You already know<br/>what you need to do.
            </h2>
            <p style={{fontSize:"clamp(14px,1.8vw,18px)",color:"rgba(255,255,255,0.35)",maxWidth:"min(380px,90vw)",margin:"0 auto 48px",lineHeight:1.8}}>
              Displyn just makes sure you {"can't"} pretend you did.
            </p>
            <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
              <a href="#" data-hover="" className="btn-solid" style={{cursor:"none",fontSize:15,padding:"16px 34px"}}>
                <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                App Store
              </a>
              <a href="#" data-hover="" className="btn-outline" style={{cursor:"none",fontSize:15,padding:"15px 32px"}}>
                <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M3.18 23.76c.37.21.8.22 1.2.01l12.1-6.96-2.54-2.54-10.76 9.49zM.14 1.93C.06 2.14 0 2.38 0 2.66v18.68c0 .28.05.52.14.73l.07.07 10.46-10.46v-.25L.21 1.86l-.07.07zM20.35 10.13l-2.75-1.58-2.84 2.84 2.84 2.84 2.77-1.6c.79-.45.79-1.19-.02-1.5zM4.38.24L16.48 7.2 13.94 9.74 3.18.24C3.58.03 4.01.04 4.38.24z"/></svg>
                Google Play
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ════════════════════════════ */}
      <footer style={{borderTop:"1px solid rgba(255,255,255,0.05)",background:"rgba(255,255,255,0.01)",padding:"clamp(40px,5vw,60px) clamp(20px,4vw,48px) 32px"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div className="footer-grid" style={{marginBottom:44}}>
            <div>
              <a href="#" data-hover="" style={{display:"inline-flex",alignItems:"center",gap:10,textDecoration:"none",marginBottom:13,cursor:"none"}}>
                <div style={{width:30,height:30,background:T.primary,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",padding:6}}><Mark size={18}/></div>
                <span style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:16,color:"#fff"}}>Displyn</span>
              </a>
              <p style={{fontSize:13,color:"rgba(255,255,255,0.25)",lineHeight:1.7,maxWidth:210}}>The accountability app that tracks what you actually do. Powered by Nyla.</p>
            </div>
            {[
              {title:"Product",links:[["#truth","The Truth"],["#nyla","Meet Nyla"],["#features","Features"],["#download","Download iOS"],["#download","Download Android"]]},
              {title:"Company",links:[["#","About"],["#","Blog"],["#","Contact"],["#","Careers"]]},
              {title:"Legal",links:[["/privacy","Privacy Policy"],["/terms","Terms of Service"],["#","Cookies"]]},
            ].map(col=>(
              <div key={col.title}>
                <div style={{fontFamily:"DM Mono,monospace",fontSize:9,color:"rgba(255,255,255,0.18)",textTransform:"uppercase",letterSpacing:"0.2em",marginBottom:13}}>{col.title}</div>
                {col.links.map(([href,label])=>(
                  <a key={label} href={href} data-hover="" style={{display:"block",fontSize:13,color:"rgba(255,255,255,0.3)",textDecoration:"none",marginBottom:9,cursor:"none",transition:"color 0.2s"}}
                    onMouseEnter={e=>(e.currentTarget.style.color="rgba(255,255,255,0.7)")} onMouseLeave={e=>(e.currentTarget.style.color="rgba(255,255,255,0.3)")}>{label}</a>
                ))}
              </div>
            ))}
          </div>
          <div style={{borderTop:"1px solid rgba(255,255,255,0.05)",paddingTop:22,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
            <p style={{fontFamily:"DM Mono,monospace",fontSize:10,color:"rgba(255,255,255,0.18)",letterSpacing:"0.08em"}}>© 2026 Displyn · Cleverfolks AI Limited</p>
            <p style={{fontFamily:"DM Mono,monospace",fontSize:10,color:"rgba(255,255,255,0.18)",letterSpacing:"0.08em"}}>Made with honesty.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
