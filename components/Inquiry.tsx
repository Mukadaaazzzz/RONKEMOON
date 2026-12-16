"use client";
import { useState, type FormEvent } from "react";
import { submitInquiry } from "../lib/supabase";

export default function Inquiry() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    setStatus("submitting");
    setMessage("");
    try {
      await submitInquiry({
        full_name: String(data.get("full_name") ?? "").trim(),
        email: String(data.get("email") ?? "").trim(),
        company: String(data.get("company") ?? "").trim() || null,
        country: String(data.get("country") ?? "").trim(),
        category: String(data.get("category") ?? ""),
        interest: String(data.get("interest") ?? "").trim(),
      });
      form.reset();
      setStatus("success");
      setMessage("Your inquiry has been received. Thank you for your interest in RonkeMoon.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "We could not submit your inquiry. Please try again.");
    }
  }
  return <form className="inquiry" onSubmit={handleSubmit} aria-busy={status === "submitting"}>
    <h3>START A CONVERSATION.</h3>
    <p>Tell us about your interest in a potential RonkeMoon relationship. Our team will review your inquiry and respond where there is a suitable opportunity for further discussion.</p>
    <fieldset className="inquiry-fields" disabled={status === "submitting"}>
      <div className="form-grid">
        <label>Full name<input name="full_name" autoComplete="name" required minLength={2} maxLength={120} /></label>
        <label>Email address<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        <label>Company / organization (optional)<input name="company" autoComplete="organization" maxLength={200} /></label>
        <label>Country / jurisdiction<input name="country" autoComplete="country-name" required minLength={2} maxLength={100} /></label>
      </div>
      <label>Investor category<select name="category" required defaultValue=""><option value="" disabled>Select your interest</option><option>Partner / Whitelist Investor</option><option>Equity Investor</option><option>Operations Investor</option></select></label>
      <label>Brief description of interest<textarea name="interest" rows={4} required minLength={10} maxLength={5000} /></label>
      <div className="inquiry-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="inquiry-consent"><input type="checkbox" name="consent" required /> I agree that RonkeMoon may store these details and contact me about this inquiry.</label>
      <button className="button primary" type="submit">{status === "submitting" ? "SUBMITTING..." : "SUBMIT INQUIRY >"}</button>
    </fieldset>
    <p className="fine" role={status === "error" ? "alert" : "status"}>{message || "Your information is used to review and respond to your inquiry. Submitting does not guarantee investment access or participation."}</p>
  </form>;
}
