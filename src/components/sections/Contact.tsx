import { FormEvent, useState } from "react";
import { person, socials } from "../../data/profile";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";
import SocialIcon from "../ui/SocialIcon";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; message: string };

const FORM_ENDPOINT = "https://formspree.io/f/mkgwrbad";

const Contact = () => {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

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
    } catch {
      setStatus({ kind: "error", message: `Couldn't send right now. Email me directly at ${person.email}.` });
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk"
      intro="Hiring for a backend or full-stack role, or have a product that needs building? Send a message."
    >
      <div className="grid gap-4 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="card h-full border border-base-content/10 bg-base-100">
            <div className="card-body p-6 md:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/60">Reach me</h3>
              <a href={`mailto:${person.email}`} className="link link-hover mt-1 break-all text-lg font-medium">
                {person.email}
              </a>
              <p className="text-base-content/70">{person.location}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.icon === "email" ? undefined : "_blank"}
                      rel={s.icon === "email" ? undefined : "noopener noreferrer"}
                      className="btn btn-square btn-outline"
                      aria-label={s.label}
                      title={s.label}
                    >
                      <SocialIcon icon={s.icon} className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal className="md:col-span-3" delay={0.05}>
          <form onSubmit={handleSubmit} className="card h-full border border-base-content/10 bg-base-100">
            <div className="card-body gap-4 p-6 md:p-8">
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

              <div aria-live="polite">
                {status.kind === "success" && (
                  <div role="status" className="alert alert-success py-3 text-sm">
                    Message sent — thanks. I'll get back to you soon.
                  </div>
                )}
                {status.kind === "error" && (
                  <div role="alert" className="alert alert-error py-3 text-sm">
                    {status.message}
                  </div>
                )}
              </div>

              <button type="submit" className="btn btn-primary" disabled={status.kind === "sending"}>
                {status.kind === "sending" && <span className="loading loading-spinner loading-sm" />}
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
};

export default Contact;
