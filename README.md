# UTrippin' Stories — Checkout Sandbox

## Quick start
1. `npm install`
2. Create `.env.local` with:
```
NEXT_PUBLIC_CHECKOUT_LAMBDA_URL=https://YOUR_LAMBDA_URL/
NEXT_PUBLIC_MEMBER_PRICE_MONTHLY=price_...
NEXT_PUBLIC_MEMBER_PRICE_ANNUAL=price_...
NEXT_PUBLIC_FRIEND_PRICE_MONTHLY=price_...
NEXT_PUBLIC_FRIEND_PRICE_ANNUAL=price_...
NEXT_PUBLIC_BASE_URL=https://utrippin.ai
```
3. `npm run dev` and open http://localhost:3000/subscribe
4. Visit `/api/env` to verify envs.

## Deploy to Netlify
- Build command: `next build`
- Publish directory: `.next`
- Functions directory: (leave blank)
- Add the same `NEXT_PUBLIC_*` env vars in Site → Settings → Environment variables.
- Redeploy.
