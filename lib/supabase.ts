export type Inquiry = { full_name: string; email: string; company: string | null; country: string; category: string; interest: string };
const categories = ["Partner / Whitelist Investor", "Equity Investor", "Operations Investor"];

export async function submitInquiry(inquiry: Inquiry): Promise<void> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) throw new Error("Inquiries are temporarily unavailable. Please try again later.");
  if (inquiry.full_name.length < 2 || inquiry.full_name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email) || inquiry.email.length > 254 ||
    (inquiry.company?.length ?? 0) > 200 || inquiry.country.length < 2 || inquiry.country.length > 100 ||
    !categories.includes(inquiry.category) || inquiry.interest.length < 10 || inquiry.interest.length > 5000
  ) throw new Error("Please check your details and describe your interest in at least 10 characters.");
  let response: Response;
  try {
    response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/investor_inquiries`, {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ ...inquiry, consent: true }),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error("We couldn’t confirm submission. Please check your connection before trying again.");
  }
  if (!response.ok) throw new Error(response.status === 429
    ? "Too many requests. Please wait a moment and try again."
    : "We couldn’t submit your inquiry. Please try again later.");
}
