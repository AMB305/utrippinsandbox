export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

function mask(v?: string|null) { return v ? v.slice(0,10) + "…" : null; }

export async function GET() {
  return Response.json({
    lambda: process.env.NEXT_PUBLIC_CHECKOUT_LAMBDA_URL ? "set" : "missing",
    prices: {
      member_monthly: !!process.env.NEXT_PUBLIC_MEMBER_PRICE_MONTHLY,
      member_annual:  !!process.env.NEXT_PUBLIC_MEMBER_PRICE_ANNUAL,
      friend_monthly: !!process.env.NEXT_PUBLIC_FRIEND_PRICE_MONTHLY,
      friend_annual:  !!process.env.NEXT_PUBLIC_FRIEND_PRICE_ANNUAL,
    },
    sample: {
      member_monthly: mask(process.env.NEXT_PUBLIC_MEMBER_PRICE_MONTHLY ?? null),
      member_annual:  mask(process.env.NEXT_PUBLIC_MEMBER_PRICE_ANNUAL ?? null),
    }
  });
}
