"use server";

export type DemoField = "name" | "company" | "email" | "phone" | "hiring" | "people" | "message";

export type DemoState = {
  status: "idle" | "invalid" | "failed" | "sent";
  errors: Partial<Record<DemoField, string>>;
  /** Handed back so nobody has to type everything again. */
  values: Partial<Record<DemoField, string>>;
};

const required: [DemoField, string][] = [
  ["name", "Enter your name."],
  ["company", "Enter your company."],
  ["email", "Enter your work email."],
  ["phone", "Enter a phone number."],
  ["hiring", "Choose who you’re hiring."],
  ["people", "Enter a rough number."],
];
const fields: DemoField[] = [...required.map(([field]) => field), "message"];

export async function requestDemo(_: DemoState, form: FormData): Promise<DemoState> {
  const values: DemoState["values"] = {};
  for (const field of fields) values[field] = String(form.get(field) ?? "").trim().slice(0, field === "message" ? 2000 : 200);

  const errors: DemoState["errors"] = {};
  for (const [field, message] of required) if (!values[field]) errors[field] = message;
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter an email like name@company.com.";
  if (values.phone && values.phone.replace(/\D/g, "").length < 8) errors.phone = "Enter a full phone number.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  // A field people can't see. Only automated senders fill it in.
  if (form.get("website")) return { status: "sent", errors: {}, values: {} };

  const destination = process.env.DEMO_REQUEST_URL;
  if (!destination) {
    console.error("A demo request could not be sent: DEMO_REQUEST_URL is not set.");
    return { status: "failed", errors: {}, values };
  }
  try {
    const response = await fetch(destination, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`the destination answered ${response.status}`);
    return { status: "sent", errors: {}, values: {} };
  } catch (error) {
    console.error("A demo request could not be sent:", error instanceof Error ? error.message : "unknown error");
    return { status: "failed", errors: {}, values };
  }
}
