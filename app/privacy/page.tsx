import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy — Displyn" };

function Mark() {
  return (
    <svg viewBox="0 0 100 100" width="18" height="18">
      {[[13.5,12,9,76],[18,11.5,36,9],[18,25.5,56,9],[18,39.5,64,9],[18,53.5,56,9],[18,67.5,36,9]].map(([x,y,w,h],i)=>(
        <rect key={i} x={x} y={y} width={w} height={h} rx="4.5" fill="white" opacity={[1,0.55,0.64,0.73,0.82,0.91][i]}/>
      ))}
    </svg>
  );
}

export default function Privacy() {
  return (
    <div style={{background:"#05050A",minHeight:"100vh",color:"#fff",fontFamily:"Inter,sans-serif"}}>
      <style>{`
        .legal-nav{padding:0 clamp(20px,4vw,48px)}
        .legal-container{max-width:680px;margin:0 auto;padding:clamp(48px,8vw,80px) clamp(20px,4vw,40px) clamp(60px,10vw,120px)}
        .legal-h1{font-family:Syne,sans-serif;font-weight:800;letter-spacing:-2px;line-height:1.0;color:#fff;margin-bottom:12px;font-size:clamp(32px,6vw,52px)}
        .legal-footer{padding:24px clamp(20px,4vw,48px)}
      `}</style>
      <header style={{position:"sticky",top:0,zIndex:50,background:"rgba(5,5,10,0.9)",backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,0.05)"}}>
        <div className="legal-nav" style={{maxWidth:1200,margin:"0 auto",height:58,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <Link href="/" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none"}}>
            <div style={{width:30,height:30,background:"#7072DD",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",padding:6}}><Mark/></div>
            <span style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:16,color:"#fff"}}>Displyn</span>
          </Link>
          <Link href="/" style={{fontSize:13,color:"rgba(255,255,255,0.35)",textDecoration:"none",fontFamily:"DM Mono,monospace",letterSpacing:"0.05em"}}>← Home</Link>
        </div>
      </header>
      <div className="legal-container">
        <p style={{fontFamily:"DM Mono,monospace",fontSize:10,color:"#7072DD",letterSpacing:"0.2em",textTransform:"uppercase",marginBottom:20}}>── Legal</p>
        <h1 className="legal-h1">Privacy Policy</h1>
        <p style={{fontSize:12,color:"rgba(255,255,255,0.22)",marginBottom:52,paddingBottom:36,borderBottom:"1px solid rgba(255,255,255,0.06)",fontFamily:"DM Mono,monospace",letterSpacing:"0.05em"}}>Last updated May 5, 2026 · Cleverfolks AI Limited</p>
        <p style={{fontSize:15,color:"rgba(255,255,255,0.48)",lineHeight:1.8,marginBottom:44}}>At Displyn, your privacy is foundational — not an afterthought. This explains what we collect, why, and how we protect it.</p>
        {[
          ["1. Who We Are","Displyn is operated by Cleverfolks AI Limited, registered in the United Kingdom."],
          ["2. What We Collect","Account info (email, name, goal), task data (status, dates, timestamps), voice input (processed immediately, not stored), usage data for Nyla's insights, device info for notifications, OAuth data from Google or Apple."],
          ["3. How We Use Your Data","To provide the core app, power Nyla's AI insights, send personalised notifications, generate shareable cards, improve the product, and communicate with you."],
          ["4. AI & Nyla","Nyla is powered by Anthropic's API using anonymised task metadata — no personally identifiable information is shared. Voice is processed immediately and never stored."],
          ["5. Data Sharing","We do not sell your data. We share only with: Supabase (database & auth), Anthropic (AI), Expo/EAS (push notifications), and Apple/Google (OAuth)."],
          ["6. The 1-Hour Deletion Rule","Tasks cannot be deleted after 1 hour. This ensures your analytics remain honest and tamper-proof — a core feature of Displyn. Full account deletion removes all data within 30 days."],
          ["7. Your Rights","Access, correct, or delete your data. Request data portability. Object to or restrict processing. Contact: privacy@displyn.com"],
          ["8. Security","All data is encrypted in transit and at rest. Supabase Row Level Security ensures you only access your own data. No API keys stored in source code."],
          ["9. Children","Displyn requires users to be at least 13 years old. We do not knowingly collect data from children under 13."],
          ["10. Contact","privacy@displyn.com · Cleverfolks AI Limited, United Kingdom"],
        ].map(([title,body],i)=>(
          <div key={i} style={{marginBottom:34}}>
            <h2 style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:"clamp(16px,2vw,19px)",color:"#fff",marginBottom:9,letterSpacing:-0.3}}>{title}</h2>
            <p style={{fontSize:14,color:"rgba(255,255,255,0.42)",lineHeight:1.8}}>{body}</p>
          </div>
        ))}
      </div>
      <footer style={{borderTop:"1px solid rgba(255,255,255,0.05)"}}>
        <div className="legal-footer" style={{maxWidth:1200,margin:"0 auto",display:"flex",justifyContent:"space-between",fontSize:11,color:"rgba(255,255,255,0.18)",fontFamily:"DM Mono,monospace",letterSpacing:"0.05em",flexWrap:"wrap",gap:8}}>
          <span>© 2026 Displyn</span>
          <div style={{display:"flex",gap:20}}>
            <Link href="/terms" style={{color:"rgba(255,255,255,0.18)",textDecoration:"none"}}>Terms</Link>
            <Link href="/" style={{color:"rgba(255,255,255,0.18)",textDecoration:"none"}}>Home</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
