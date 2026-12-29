"use client";

import { useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";

const actions = {
  membership: "Register for free",
  contact: "Send message",
  assistance: "Request a call",
  donation: "Send donation enquiry",
  partner: "Send partnership enquiry",
  volunteer: "Register interest",
};
export type EnquiryKind = keyof typeof actions;

const text = z.string().trim().min(1, "Please complete this field.").max(100)
  .regex(/^[^<>\r\n]+$/, "Please use plain text on one line.");
const phone = z.string().trim().regex(/^(?:\+91)?[6-9]\d{9}$/, "Use a 10-digit Indian mobile number, optionally starting with +91.");
const email = z.string().trim().max(254).email("Enter a valid email address.");
const amount = z.string().regex(/^\d{1,8}(?:\.\d{1,2})?$/, "Enter a rupee amount with up to two decimal places.")
  .refine(value => Number(value) >= 100 && Number(value) <= 10000000, "Enter ₹100 to ₹1,00,00,000.");

function fieldsFor(kind: EnquiryKind) {
  return z.object({
    name: text,
    email: kind === "assistance" ? email.optional() : email,
    phone: ["donation", "volunteer", "assistance"].includes(kind) ? phone : phone.optional(),
    organization: kind === "partner" ? text : text.optional(),
    amount: kind === "donation" ? amount : amount.optional(),
    message: kind === "contact" ? z.string().trim().min(1, "Enter a message.").max(600)
      .regex(/^[^<>]+$/, "Use plain text without angle brackets.") : z.string().optional(),
    consent: z.boolean().refine(Boolean, "Your consent is required to send this form."),
    website: z.string().max(0).optional(),
  });
}

type Values = z.infer<ReturnType<typeof fieldsFor>>;
const inputClass = "mt-2 block min-h-12 w-full rounded-lg border border-slate-400 bg-white px-3 py-2 font-normal text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 aria-invalid:border-red-700";

export default function Enquiry({ kind }: { kind: EnquiryKind }) {
  const id = useId();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(fieldsFor(kind)), shouldUnregister: true,
  });
  const previous = useRef<{ payload: string; requestId: string } | null>(null);
  const [failure, setFailure] = useState("");
  const [receipt, setReceipt] = useState<{ submissionId: string; preview: boolean } | null>(null);

  async function submit(values: Values) {
    setFailure("");
    try {
      const payload = JSON.stringify({ kind, ...values });
      if (previous.current?.payload !== payload) previous.current = { payload, requestId: crypto.randomUUID() };
      const response = await fetch("/api/enquiry.php", {
        method: "POST", credentials: "omit", cache: "no-store", redirect: "error",
        headers: { "Content-Type": "application/json", "X-Avinya-Form": "1" },
        body: JSON.stringify({ kind, ...values, requestId: previous.current.requestId }),
        signal: AbortSignal.timeout(30000),
      });
      if (response.status === 429) return setFailure("Too many requests. Wait a minute before trying again.");
      if (response.status === 422) return setFailure("Please check your entries and use plain text.");
      const result = await response.json();
      if (!response.ok || result.status !== "ok" || typeof result.submissionId !== "string") throw new Error();
      previous.current = null;
      setReceipt({ submissionId: result.submissionId, preview: result.preview === true });
    } catch {
      setFailure("We could not confirm your request. Try again here with the same details or contact the foundation.");
    }
  }

  function field(key: Exclude<keyof Values, "website" | "consent">, label: string, type = "text", autoComplete = "off") {
    const attrs = {
      ...register(key), id: id + key, required: true, autoComplete,
      "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? id + key + "-error" : undefined,
      className: inputClass,
    };
    return (
      <div>
        <label className="font-semibold" htmlFor={attrs.id}>{label}</label>
        {key === "message" ? <textarea {...attrs} rows={4} maxLength={600} /> :
          <input {...attrs} type={type} maxLength={key === "email" ? 254 : 100} inputMode={key === "amount" ? "decimal" : undefined} />}
        {errors[key] && <p id={id + key + "-error"} role="alert" className="mt-2 text-sm text-red-800">{errors[key]?.message}</p>}
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 text-left text-slate-900 sm:p-8">
      <div role="status" aria-live="polite">
        {receipt && <div className="space-y-3">
          <CircleCheck className="size-8 text-teal-700" aria-hidden />
          <h2 className="text-2xl font-bold">{receipt.preview ? "Local test saved" : kind === "membership" ? "Free registration received" : "Request received"}</h2>
          {receipt.preview && <p>This preview did not contact the foundation.</p>}
          {kind === "donation" && <p>No payment was taken. This reference is for your enquiry only.</p>}
          <p className="break-all">Reference <strong>{receipt.submissionId}</strong></p>
        </div>}
      </div>
      {!receipt && <form method="post" action="/api/enquiry.php" noValidate onSubmit={handleSubmit(submit)} aria-busy={isSubmitting} className="space-y-5">
        {kind === "membership" && <p>Membership is free, with no joining or renewal fees.</p>}
        {kind === "donation" && <p>Ask about a one-time contribution. No payment is taken on this form.</p>}
        <p className="text-sm text-slate-700">All fields are required. Please leave out medical records, identity numbers and bank details.</p>
        <input hidden tabIndex={-1} autoComplete="off" {...register("website")} />
        {field("name", "Full name", "text", "name")}
        {kind !== "assistance" && field("email", "Email address", "email", "email")}
        {["assistance", "volunteer", "donation"].includes(kind) && field("phone", "Mobile number (India)", "tel", "tel")}
        {kind === "donation" && field("amount", "Proposed contribution (₹)")}
        {kind === "partner" && field("organization", "Organisation", "text", "organization")}
        {kind === "contact" && field("message", "Message")}
        <label className="flex min-h-11 items-start gap-3">
          <input type="checkbox" required className="mt-1 size-5 shrink-0 accent-teal-700" {...register("consent")}
            aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? id + "consent" : undefined} />
          <span>I agree that Avinya Care Foundation may store my details and contact me about this request.</span>
        </label>
        {errors.consent && <p role="alert" id={id + "consent"} className="text-red-800">{errors.consent.message}</p>}
        <a href="/privacy" className="inline-block font-medium text-teal-800 underline underline-offset-4">Read our privacy policy</a>
        {failure && <p role="alert" className="text-red-800">{failure}</p>}
        <button disabled={isSubmitting} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-900 disabled:opacity-70">
          {isSubmitting ? <>Sending… <LoaderCircle aria-hidden className="size-5 motion-safe:animate-spin" /></> : <>{actions[kind]} <ArrowRight aria-hidden className="size-5" /></>}
        </button>
      </form>}
    </div>
  );
}
