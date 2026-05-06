import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of Service — Displyn" };

function Mark() {
  return (
    <svg viewBox="0 0 100 100" width="18" height="18">
      {[[13.5,12,9,76],[18,11.5,36,9],[18,25.5,56,9],[18,39.5,64,9],[18,53.5,56,9],[18,67.5,36,9]].map(([x,y,w,h],i)=>(
        <rect key={i} x={x} y={y} width={w} height={h} rx="4.5" fill="white" opacity={[1,0.55,0.64,0.73,0.82,0.91][i]}/>
      ))}
    </svg>
  );
}

export default function Terms() {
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
        <h1 className="legal-h1">Terms of Service</h1>
        <p style={{fontSize:12,color:"rgba(255,255,255,0.22)",marginBottom:52,paddingBottom:36,borderBottom:"1px solid rgba(255,255,255,0.06)",fontFamily:"DM Mono,monospace",letterSpacing:"0.05em"}}>Last updated May 5, 2026 · Cleverfolks AI Limited</p>
        <p style={{fontSize:15,color:"rgba(255,255,255,0.48)",lineHeight:1.8,marginBottom:44}}>By using Displyn, you agree to these terms. They&apos;re shorter than the excuses Nyla&apos;s seen in your task history.</p>
        {[
          ["1. Acceptance","By downloading or using Displyn, you agree to these Terms and our Privacy Policy. You must be at least 13 years old."],
          ["2. Your Account","You are responsible for account security and must provide accurate info. Notify us at support@displyn.com of any unauthorised access. You may not share your account."],
          ["3. The 1-Hour Deletion Rule ⚠️","Tasks cannot be deleted or modified after 1 hour of creation. This is intentional — your analytics remain honest and tamper-proof. By using Displyn, you explicitly accept this. This is not a bug. It is the point."],
          ["4. Subscriptions","First Month $5.99 one-time · PRO Monthly $5.99/mo auto-renewable · PRO Yearly $49.99/yr (~30% cheaper). Cancel via App Store or Google Play at least 24 hours before renewal. No partial refunds except where required by law."],
          ["5. Acceptable Use","Do not use Displyn for unlawful purposes, reverse engineer the app or AI, use automated scripts, impersonate others, or share account credentials."],
          ["6. AI Features","Nyla's insights are guidance, not professional advice — not a substitute for mental health, medical, or financial professionals."],
          ["7. Your Content","You own your task data. We hold a limited licence to process it to provide the service. You may export data or request deletion at any time."],
          ["8. Intellectual Property","Displyn, Nyla, and all branding are owned by Cleverfolks AI Limited. No reproduction without written permission."],
          ["9. Disclaimers","Displyn is provided \"as is\". We are not liable for indirect or consequential damages."],
          ["10. Governing Law","These terms are governed by the laws of England and Wales."],
          ["11. Contact","legal@displyn.com · Cleverfolks AI Limited, United Kingdom"],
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
            <Link href="/privacy" style={{color:"rgba(255,255,255,0.18)",textDecoration:"none"}}>Privacy</Link>
            <Link href="/" style={{color:"rgba(255,255,255,0.18)",textDecoration:"none"}}>Home</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
