"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

function Field({ home, label, wide, children }) {
  if (!home) return children;
  return <label className={wide ? "od-form-group od-wide" : "od-form-group"}>{label}{children}</label>;
}

export function QuoteForm({ home = true, model = "", industry = "" }) {
  const router = useRouter();
  const industryLine = industry ? "Industry: " + industry : "";
  const initialRequirements = [model ? "Model: " + model : "", industryLine].filter(Boolean).map((line) => line + "\n").join("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    if (model && !payload.Requirements.includes(model)) payload.Requirements = model + "\n" + payload.Requirements;

    if (industryLine && !payload.Requirements.split("\n").includes(industryLine)) {
      payload.Requirements = industryLine + "\n" + payload.Requirements;
    }

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your request. Please email us directly.");
      }

      form.reset();
      setStatus("success");
      setMessage("Thank you. Your request has been sent. Redirecting to products...");
      window.setTimeout(() => {
        router.push("/products");
      }, 1600);
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <Field home={home} label="Your name"><input className="field" name="Your Name" placeholder="Your Name" required /></Field>
      <Field home={home} label="Your email"><input className="field" type="email" name="Your Email" placeholder="Your Email" required /></Field>
      <Field home={home} label="Company name"><input className="field" name="Company Name" placeholder="Company Name" required /></Field>
      <Field home={home} label="Company website"><input className="field" name="Company Website / URL" placeholder="Company Website / URL" /></Field>
      <Field home={home} label="Product category"><select className="field" name="Product Category" defaultValue="" required>
        <option value="" disabled>Product Category</option>
        <option>Stainless Steel Drinkware</option>
        <option>Plastic Drinkware</option>
        <option>Glass Drinkware</option>
        <option>Lunch Boxes / Food Containers</option>
        <option>Mixed Product Program</option>
      </select></Field>
      <Field home={home} label="Shipping destination"><input className="field" name="Shipping Destination Country" placeholder="Shipping Destination Country" required /></Field>
      <Field home={home} label="Quantity (pcs)" wide><input className="field" name="Quantity (PCS)" placeholder="Quantity (PCS)" required /></Field>
      <Field home={home} label="Tell us about your project" wide><textarea className="field full" name="Requirements" defaultValue={initialRequirements} placeholder="Model, material, capacity, logo, packaging, testing, and target delivery date..." /></Field>
      <button className="btn btn-primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : home ? "Submit inquiry" : "Submit Now"}
      </button>
      {message ? (
        <p role="status" className={`form-status is-visible ${status === "error" ? "is-error" : ""}`}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
