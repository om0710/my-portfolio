"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { personalInfo } from "@/lib/data";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";

const schema = z.object({
  name: z.string().min(2, "Enter at least 2 characters."),
  email: z.email("Enter a valid email address."),
  message: z.string().min(10, "Write at least 10 characters."),
});

type Input = z.infer<typeof schema>;

const field =
  "w-full border-b border-black/20 bg-transparent py-3 outline-none transition-colors placeholder:text-black/35 focus:border-flame aria-invalid:border-red-600";

function openMailClient({ name, email, message }: Input) {
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Hi Om,\n\n${message}\n\n${name}\n${email}`);
  toast.info("Opening your email app to send this message.");
  window.location.href = `mailto:${personalInfo.socials.emailRaw}?subject=${subject}&body=${body}`;
}

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Input>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: Input) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Message sent.");
        reset();
      } else if (result.useFallback) {
        openMailClient(data);
      } else {
        toast.error(result.error ?? "The message could not be sent. Try again.");
      }
    } catch {
      openMailClient(data);
    }
  };

  const fields = [
    { id: "name", label: "Your name", type: "text", autoComplete: "name" },
    { id: "email", label: "Your email", type: "email", autoComplete: "email" },
  ] as const;

  return (
    <section id="contact" className="border-t border-black/10 pb-24 pt-20">
      <div className="relative px-5 text-center">
        <h2 className="display flex flex-wrap justify-center gap-x-[0.22em] text-[clamp(3.75rem,14vw,12rem)]">
          {["Let's", "talk", "now"].map((word, i) => (
            <Reveal key={word} delay={i * 120}>
              {word}
            </Reveal>
          ))}
        </h2>
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 md:-top-8">
          <Magnetic>
            <a
              href={personalInfo.socials.phone}
              className="grid size-20 place-items-center rounded-full bg-flame text-xs font-bold uppercase text-white transition-transform hover:scale-110 md:size-28"
            >
              Book a call
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-14 px-5 md:grid-cols-[1fr_1.3fr]">
        <div className="space-y-6">
          <p className="max-w-sm leading-relaxed text-mute">
            Have an internship opening, a project idea, or want to talk about agents? Send a message.
          </p>
          <ul className="space-y-2 font-medium">
            <li>
              <a className="hover:text-flame" href={personalInfo.socials.email}>
                {personalInfo.socials.emailRaw}
              </a>
            </li>
            <li>
              <a className="hover:text-flame" href={personalInfo.socials.phone}>
                +91 {personalInfo.socials.phoneRaw}
              </a>
            </li>
            <li className="text-mute">{personalInfo.socials.location}</li>
          </ul>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
          {fields.map((f) => (
            <div key={f.id}>
              <label htmlFor={f.id} className="text-xs font-semibold uppercase">
                {f.label}
              </label>
              <input
                id={f.id}
                type={f.type}
                autoComplete={f.autoComplete}
                aria-invalid={!!errors[f.id]}
                className={field}
                {...register(f.id)}
              />
              {errors[f.id] && <p className="mt-1 text-xs text-red-600">{errors[f.id]?.message}</p>}
            </div>
          ))}
          <div>
            <label htmlFor="message" className="text-xs font-semibold uppercase">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              aria-invalid={!!errors.message}
              className={`${field} resize-none`}
              {...register("message")}
            />
            {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex cursor-pointer items-center bg-ink text-xs font-semibold uppercase text-white disabled:opacity-60"
          >
            <span className="px-7">{isSubmitting ? "Sending" : "Send message"}</span>
            <span className="bg-flame p-4">
              {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
