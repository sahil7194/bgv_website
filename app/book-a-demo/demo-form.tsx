"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { company } from "@/lib/company";
import { requestDemo, type DemoField, type DemoState } from "./actions";

const start: DemoState = { status: "idle", errors: {}, values: {} };

export function DemoForm() {
  const [state, action, sending] = useActionState(requestDemo, start);
  const form = useRef<HTMLFormElement>(null);
  const sent = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true], [data-invalid=true]")?.focus();
    if (state.status === "sent") sent.current?.focus();
  }, [state]);

  if (state.status === "sent")
    return (
      <div className="form-sent" ref={sent} tabIndex={-1} role="status">
        <h2>Thanks, we have your request</h2>
        <p>We’ll reply to arrange a time.</p>
      </div>
    );

  const describe = (field: DemoField) => ({
    id: field,
    name: field,
    defaultValue: state.values[field],
    "aria-invalid": Boolean(state.errors[field]),
    "aria-describedby": state.errors[field] ? `${field}-error` : undefined,
  });
  const error = (field: DemoField) => state.errors[field] && <p id={`${field}-error`} className="field-error">{state.errors[field]}</p>;

  return (
    <form className="demo-form" ref={form} action={action} noValidate>
      <div><label htmlFor="name">Your name</label><input {...describe("name")} type="text" autoComplete="name" />{error("name")}</div>
      <div><label htmlFor="company">Company</label><input {...describe("company")} type="text" autoComplete="organization" />{error("company")}</div>
      <div><label htmlFor="email">Work email</label><input {...describe("email")} type="email" autoComplete="email" />{error("email")}</div>
      <div><label htmlFor="phone">Phone</label><input {...describe("phone")} type="tel" autoComplete="tel" />{error("phone")}</div>
      <fieldset className="full-row" aria-describedby={state.errors.hiring ? "hiring-error" : undefined}>
        <legend>Who are you hiring?</legend>
        <div className="radio-row">
          {["Office teams", "Field teams", "Both"].map((option) => (
            <label key={option}><input type="radio" name="hiring" value={option} defaultChecked={state.values.hiring === option} data-invalid={Boolean(state.errors.hiring)} />{option}</label>
          ))}
        </div>
        {error("hiring")}
      </fieldset>
      <div className="full-row"><label htmlFor="people">How many people do you need to check?</label><input {...describe("people")} type="text" inputMode="numeric" />{error("people")}</div>
      <div className="full-row"><label htmlFor="message">Anything else we should know? (optional)</label><textarea {...describe("message")} />{error("message")}</div>
      <div className="form-trap" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
      {state.status === "failed" && <p className="form-notice" role="alert">We couldn’t send your request. Your details are still here, so try again in a moment, or reach us at {company.phone} or {company.salesEmail}.</p>}
      <div className="full-row"><button className="btn-primary" type="submit" disabled={sending}>{sending ? "Sending…" : "Book a demo"}</button></div>
      <small className="full-row">We use these details only to reply to you. See our <Link href="/privacy" className="text-brand-dark underline">privacy policy</Link>.</small>
    </form>
  );
}
