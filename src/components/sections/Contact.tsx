import { FormEvent, useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, Check, CheckCircle2, Copy, MapPin, X } from "lucide-react";
import { person, socials } from "../../data/profile";
import Reveal from "../ui/Reveal";
import SocialIcon from "../ui/SocialIcon";
import { track } from "../../lib/analytics";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; message: string };

const FORM_ENDPOINT = "https://formspree.io/f/mkgwrbad";

// Dot grid tinted with the panel's own content colour, so it shows on any theme's neutral.
const panelDots = {
  backgroundImage: "radial-gradient(circle, oklch(var(--nc) / 0.12) 1px, transparent 1px)",
  backgroundSize: "24px 24px",
};

const CopyEmail = () => {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setState("copied");
      track("email-copy");
    } catch {
      setState("failed");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="btn btn-sm gap-1.5 border-neutral-content/25 bg-neutral-content/10 text-neutral-content hover:border-neutral-content/40 hover:bg-neutral-content/20"
      >
        {state === "copied" ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy"}
      </button>
      <span className="sr-only" aria-live="polite">
        {state === "copied" ? "Email address copied to clipboard" : state === "failed" ? "Could not copy the email address" : ""}
      </span>
    </>
  );
};

/** How long each toast stays up. Errors stay longer: they carry the fallback email address. */
const TOAST_MS = { success: 5000, error: 8000 } as const;

/** Bottom-corner toast for the form result. Dismisses itself, or via the close button. */
const FormToast = ({ status, onDismiss }: { status: Status; onDismiss: () => void }) => {
  const reduce = useReducedMotion();
  const visible = status.kind === "success" || status.kind === "error";

  useEffect(() => {
    if (status.kind !== "success" && status.kind !== "error") return;
    const t = setTimeout(onDismiss, TOAST_MS[status.kind]);
    return () => clearTimeout(t);
  }, [status, onDismiss]);

  return (
    // The live region is always mounted so screen readers announce the message when it appears.
    <div className="toast toast-end toast-bottom z-50 p-4" aria-live="polite" data-clarity-mask="true">
      <AnimatePresence>
        {visible && (
          <motion.div
            key={status.kind}
            role={status.kind === "error" ? "alert" : "status"}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
            className={`alert max-w-sm items-start gap-3 whitespace-normal text-left shadow-xl ${
              status.kind === "error" ? "alert-error" : "alert-success"
            }`}
          >
            {status.kind === "error" ? (
              <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            )}
            <span className="text-sm">
              {status.kind === "error" ? status.message : "Message sent. Thanks, I'll get back to you soon."}
            </span>
            <button
              type="button"
              onClick={onDismiss}
              className="btn btn-circle btn-ghost btn-xs -mr-1 shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Contact = () => {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const dismiss = useCallback(() => setStatus({ kind: "idle" }), []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus({ kind: "success" });
      track("contact-submit", { result: "success" }); // result only, never the message or sender
    } catch {
      setStatus({ kind: "error", message: `Couldn't send right now. Email me directly at ${person.email}.` });
      track("contact-submit", { result: "error" });
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-box bg-neutral text-neutral-content">
            <div className="pointer-events-none absolute inset-0 opacity-70" style={panelDots} aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-primary/25 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14 lg:p-14">
              {/* Pitch + direct contact */}
              <div className="flex flex-col">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-content/70">
                  <span className="h-px w-6 bg-primary" aria-hidden="true" />
                  Contact
                </p>
                <h2 id="contact-title" className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                  Let's talk
                </h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-content/80">
                  Hiring for a full-stack role, or have a product that needs building? Send a message.
                </p>

                <div className="mt-8">
                  <p className="text-xs font-medium uppercase tracking-wider text-neutral-content/60">Email</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${person.email}`}
                      className="break-all text-xl font-semibold underline decoration-primary decoration-2 underline-offset-4 hover:decoration-neutral-content md:text-2xl"
                    >
                      {person.email}
                    </a>
                    <CopyEmail />
                  </div>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target={s.icon === "email" ? undefined : "_blank"}
                        rel={s.icon === "email" ? undefined : "noopener noreferrer"}
                        className="btn btn-square border-neutral-content/25 bg-transparent text-neutral-content hover:border-neutral-content hover:bg-neutral-content hover:text-neutral"
                        aria-label={s.label}
                        title={s.label}
                        data-umami-event="social-click"
                        data-umami-event-network={s.icon}
                        data-umami-event-from="contact"
                      >
                        <SocialIcon icon={s.icon} className="size-5" />
                      </a>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 flex items-center gap-2 text-sm text-neutral-content/70 lg:mt-auto lg:pt-8">
                  <MapPin className="size-4" aria-hidden="true" />
                  {person.location}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="card bg-base-100 text-base-content shadow-xl" data-clarity-mask="true">
                <div className="card-body gap-4 p-6 md:p-8">
                  <h3 className="text-lg font-semibold">Send a message</h3>
                  <label className="form-control w-full">
                    <span className="label-text mb-1 font-medium">Your email</span>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className="input input-bordered w-full"
                    />
                  </label>
                  <label className="form-control w-full">
                    <span className="label-text mb-1 font-medium">Message</span>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="What are you working on?"
                      className="textarea textarea-bordered w-full text-base"
                    />
                  </label>

                  <button type="submit" className="btn btn-primary" disabled={status.kind === "sending"}>
                    {status.kind === "sending" && <span className="loading loading-spinner loading-sm" />}
                    {status.kind === "sending" ? "Sending…" : "Send message"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
      <FormToast status={status} onDismiss={dismiss} />
    </section>
  );
};

export default Contact;
