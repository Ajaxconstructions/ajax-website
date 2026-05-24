"use client";

import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectTypes } from "@/content/services";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/motion/FadeUp";
import { SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  suburb: string;
  message: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  suburb: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email.";
    if (!form.phone.trim()) next.phone = "Please enter your phone number.";
    if (!form.projectType) next.projectType = "Please select a project type.";
    if (!form.message.trim()) next.message = "Please tell us about your project.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm(initialForm);
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container-wide grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <SectionHeading
            label="Contact"
            title="Request a quote."
            description="Residential or commercial — tell us about your project and we'll respond within 24–48 hours."
          />

          <FadeUp delay={0.1} className="mt-12 space-y-8">
            <div>
              <p className="text-xs uppercase tracking-label text-muted">Phone</p>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="mt-2 block text-lg text-foreground transition-colors hover:text-accent"
              >
                {siteConfig.phone}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-label text-muted">Email</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2 block text-lg text-foreground transition-colors hover:text-accent"
              >
                {siteConfig.email}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-label text-muted">Location</p>
              <p className="mt-2 text-lg text-foreground">{siteConfig.location}</p>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.15}>
          <form
            onSubmit={handleSubmit}
            className="mt-4"
            noValidate
          >
            <div className="grid gap-5">
              <Field
                label="Name"
                id="name"
                value={form.name}
                error={errors.name}
                onChange={(value) => updateField("name", value)}
                required
              />
              <Field
                label="Email"
                id="email"
                type="email"
                value={form.email}
                error={errors.email}
                onChange={(value) => updateField("email", value)}
                required
              />
              <Field
                label="Phone"
                id="phone"
                type="tel"
                value={form.phone}
                error={errors.phone}
                onChange={(value) => updateField("phone", value)}
                required
              />
              <div>
                <label
                  htmlFor="projectType"
                  className="mb-2 block text-xs uppercase tracking-label text-muted"
                >
                  Project Type
                </label>
                <select
                  id="projectType"
                  value={form.projectType}
                  onChange={(e) => updateField("projectType", e.target.value)}
                  className={cn(
                    "w-full border-0 border-b bg-transparent px-0 py-3 text-sm text-foreground outline-none transition-colors focus:border-foreground/40",
                    errors.projectType ? "border-red-400/60" : "border-foreground/15"
                  )}
                >
                  <option value="">Select project type</option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.projectType && (
                  <p className="mt-2 text-xs text-red-300">{errors.projectType}</p>
                )}
              </div>
              <Field
                label="Suburb"
                id="suburb"
                value={form.suburb}
                onChange={(value) => updateField("suburb", value)}
                placeholder="e.g. Brighton"
              />
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs uppercase tracking-label text-muted"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder="Tell us about your project, timeline, and scope..."
                  className={cn(
                    "w-full resize-none border-0 border-b bg-transparent px-0 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-dim focus:border-foreground/40",
                    errors.message ? "border-red-400/60" : "border-foreground/15"
                  )}
                />
                {errors.message && (
                  <p className="mt-2 text-xs text-red-300">{errors.message}</p>
                )}
              </div>
            </div>

            <div className="mt-8">
              <Button type="submit" variant="primary" className="w-full sm:w-auto">
                Send Enquiry
              </Button>
            </div>

            <AnimatePresence>
              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 text-sm text-muted"
                >
                  Thank you — your enquiry has been received. We&rsquo;ll be in
                  touch shortly.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  error,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs uppercase tracking-label text-muted">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full border-0 border-b bg-transparent px-0 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-dim focus:border-foreground/40",
          error ? "border-red-400/60" : "border-foreground/15"
        )}
      />
      {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
    </div>
  );
}
