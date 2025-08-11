"use client";

const tiers = [
  { key: "member_monthly",  label: "Member – $3/mo" },
  { key: "member_annual",   label: "Member – $30/yr" },
  { key: "friend_monthly",  label: "Friend – $13/mo" },
  { key: "friend_annual",   label: "Friend – $148/yr" },
];

export default function SubscribePage() {
  async function go(tier) {
    const map = {
      member_monthly:  process.env.NEXT_PUBLIC_MEMBER_PRICE_MONTHLY,
      member_annual:   process.env.NEXT_PUBLIC_MEMBER_PRICE_ANNUAL,
      friend_monthly:  process.env.NEXT_PUBLIC_FRIEND_PRICE_MONTHLY,
      friend_annual:   process.env.NEXT_PUBLIC_FRIEND_PRICE_ANNUAL,
    };
    const priceId = map[tier];
    if (!priceId) {
      alert(`Missing priceId for ${tier}. Check env vars on Netlify.`);
      return;
    }
    const LAMBDA = process.env.NEXT_PUBLIC_CHECKOUT_LAMBDA_URL;
    if (!LAMBDA) {
      alert("Missing NEXT_PUBLIC_CHECKOUT_LAMBDA_URL");
      return;
    }
    const res = await fetch(LAMBDA, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ tier, priceId, userId: "sandbox-user" }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else alert("Checkout failed: " + (data.error || "unknown"));
  }

  return (
    <main style={{maxWidth:600,margin:"40px auto",fontFamily:"system-ui, sans-serif"}}>
      <h1>UTrippin’ — Sandbox Subscribe</h1>
      <p>Clicks open Stripe Checkout via your AWS Lambda.</p>
      <div style={{display:"grid",gap:12,marginTop:20}}>
        {tiers.map(t=>(
          <button key={t.key} onClick={()=>go(t.key)}
            style={{padding:"12px 16px",borderRadius:12,border:"1px solid #ddd",textAlign:"left"}}>
            {t.label}
          </button>
        ))}
      </div>
      <p style={{marginTop:24,fontSize:12,opacity:.7}}>
        Uses <code>NEXT_PUBLIC_*</code> price IDs; no server envs required.
      </p>
      <a href="/api/env" style={{display:"inline-block",marginTop:10}}>Check env</a>
    </main>
  );
}
