"use client";

import { useState } from "react";
import { Loader2, CheckCircle2, AlertTriangle } from "lucide-react";

const INTERESTS = [
  "Web Design & Development",
  "Shopify Web Design & Development",
  "Ecommerce Web Design & Development",
  "Conversion Rate Optimization",
  "Search Engine Optimization",
  "Social Media Ads",
  "Google Ads",
  "Email Marketing",
];

const EMAIL_CHAR = /^[a-zA-Z0-9@._+-]*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHAR = /^[0-9+ -]*$/;
const PHONE_DIGITS = /^\d{7,15}$/;

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({ email: "", phone: "" });

  function handleEmailChange(e) {
    const value = e.target.value;
    if (!EMAIL_CHAR.test(value)) {
      e.target.value = value.replace(/[^a-zA-Z0-9@._+-]/g, "");
    }
    setFieldErrors((prev) => ({ ...prev, email: "" }));
  }

  function handleEmailBlur(e) {
    const value = e.target.value.trim();
    if (value && !EMAIL_PATTERN.test(value)) {
      setFieldErrors((prev) => ({ ...prev, email: "Please enter a valid email address (e.g. name@example.com)." }));
    } else {
      setFieldErrors((prev) => ({ ...prev, email: "" }));
    }
  }

  function handlePhoneChange(e) {
    const value = e.target.value;
    if (!PHONE_CHAR.test(value)) {
      e.target.value = value.replace(/[^0-9+ -]/g, "");
    }
    setFieldErrors((prev) => ({ ...prev, phone: "" }));
  }

  function handlePhoneBlur(e) {
    const value = e.target.value.trim();
    const digitsOnly = value.replace(/\D/g, "");
    if (value && !PHONE_DIGITS.test(digitsOnly)) {
      setFieldErrors((prev) => ({ ...prev, phone: "Please enter a valid phone number (digits only, 7–15 digits)." }));
    } else {
      setFieldErrors((prev) => ({ ...prev, phone: "" }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const emailValue = form.email.value.trim();
    const phoneValue = form.phone.value.trim();
    const phoneDigits = phoneValue.replace(/\D/g, "");

    const nextFieldErrors = { email: "", phone: "" };
    if (!EMAIL_PATTERN.test(emailValue)) {
      nextFieldErrors.email = "Please enter a valid email address (e.g. name@example.com).";
    }
    if (phoneValue && !PHONE_DIGITS.test(phoneDigits)) {
      nextFieldErrors.phone = "Please enter a valid phone number (digits only, 7–15 digits).";
    }
    setFieldErrors(nextFieldErrors);
    if (nextFieldErrors.email || nextFieldErrors.phone) {
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const data = {
      firstName,
      lastName,
      email: emailValue,
      phone: phoneValue,
      interest: form.interest.value,
      message: form.message.value.trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatus("error");
        setErrorMsg(json.error || "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg("Network error — please check your connection and try again.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <fieldset>
        <legend>I am currently interested in:</legend>
        <div className="contact-interests">
          {INTERESTS.map((i) => (
            <label key={i}>
              <input type="radio" name="interest" value={i} defaultChecked={i === INTERESTS[0]} />
              {i}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="contact-form-grid">
        <div className="field">
          <label htmlFor="firstName">First Name *</label>
          <input id="firstName" name="firstName" type="text" required autoComplete="given-name" />
        </div>
        <div className="field">
          <label htmlFor="lastName">Last Name *</label>
          <input id="lastName" name="lastName" type="text" required autoComplete="family-name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            onChange={handleEmailChange}
            onBlur={handleEmailBlur}
            aria-invalid={Boolean(fieldErrors.email)}
          />
          {fieldErrors.email && <p className="field-error">{fieldErrors.email}</p>}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            onChange={handlePhoneChange}
            onBlur={handlePhoneBlur}
            aria-invalid={Boolean(fieldErrors.phone)}
          />
          {fieldErrors.phone && <p className="field-error">{fieldErrors.phone}</p>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Message *</label>
        <textarea id="message" name="message" rows={5} required />
      </div>

      <button type="submit" className="btn btn-gold" disabled={status === "loading"} data-cursor-hover>
        {status === "loading" ? (
          <>
            <Loader2 size={17} className="spin" /> Sending...
          </>
        ) : (
          "Send Message"
        )}
      </button>

      {status === "success" && (
        <p className="form-status form-status-success">
          <CheckCircle2 size={17} /> Thanks — your message has been sent. We&apos;ll be in touch soon.
        </p>
      )}
      {status === "error" && (
        <p className="form-status form-status-error">
          <AlertTriangle size={17} /> {errorMsg}
        </p>
      )}
    </form>
  );
}
