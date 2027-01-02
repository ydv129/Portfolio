"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "../atoms/Badge";
import { Button } from "../atoms/Button";
import { MaterialIcon } from "../atoms/MaterialIcon";
import { PROFILE_URL } from "@/constants/profile";
import { handleSpotlightMove } from "@/utils/spotlight";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/myejakqk";

const ENQUIRY_TYPES = [
  "Design Sprint",
  "Product Build",
  "Audit & Tune",
  "General",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[A-Za-z\s.'-]{2,50}$/;

const COMMON_DOMAIN_TYPOS = {
  "gamil.com": "gmail.com",
  "gmial.com": "gmail.com",
  "gnail.com": "gmail.com",
  "hotmal.com": "hotmail.com",
  "outlok.com": "outlook.com",
  "yaho.com": "yahoo.com",
};

const cleanSingleLine = (value) =>
  value
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/[\r\n]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trimStart();

const cleanMessage = (value) =>
  value
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\n{3,}/g, "\n\n");

export const ContactSection = React.memo(() => {
  const formLoadedAt = useRef(Date.now());
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const messageInputRef = useRef(null);

  const [enquiryType, setEnquiryType] = useState("Product Build");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    _gotcha: "",
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [domainHint, setDomainHint] = useState("");
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const onScopeSelected = (event) => {
      if (ENQUIRY_TYPES.includes(event.detail)) {
        setEnquiryType(event.detail);
      }
      window.setTimeout(() => nameInputRef.current?.focus(), 450);
    };
    window.addEventListener("select-enquiry-scope", onScopeSelected);
    return () =>
      window.removeEventListener("select-enquiry-scope", onScopeSelected);
  }, []);

  const validateField = (field, value) => {
    if (field === "name") {
      const v = value.trim();
      if (!NAME_REGEX.test(v)) {
        return "Enter 2 to 50 letters using spaces, dots, hyphens, or apostrophes.";
      }
      return "";
    }

    if (field === "email") {
      const v = value.trim().toLowerCase();
      if (!v || v.length > 254 || !EMAIL_REGEX.test(v)) {
        return "Enter a valid email address (for example you@example.com).";
      }
      return "";
    }

    if (field === "message") {
      const v = value.trim();
      if (v.length < 10 || v.length > 1000) {
        return "Enter between 10 and 1000 characters.";
      }
      if (/[<>]/.test(v)) {
        return "HTML tags are not allowed.";
      }
      const linkCount = (v.match(/https?:\/\//gi) || []).length;
      if (linkCount > 2) {
        return "Include at most 2 links in your message.";
      }
      return "";
    }

    return "";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    let nextValue = value;
    if (name === "name") {
      nextValue = cleanSingleLine(value);
    } else if (name === "email") {
      nextValue = cleanSingleLine(value).toLowerCase().replace(/\s+/g, "");
      const domain = nextValue.split("@")[1];
      setDomainHint(COMMON_DOMAIN_TYPOS[domain] || "");
    } else if (name === "message") {
      nextValue = cleanMessage(value);
    }

    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    if (touched[name] && errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, nextValue),
      }));
    }
    if (status === "success" || status === "error") {
      setStatus("idle");
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "submitting") return;
    if (formData._gotcha) return;
    if (Date.now() - formLoadedAt.current < 3000) return;

    const nextErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      message: validateField("message", formData.message),
    };
    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameInputRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailInputRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageInputRef.current?.focus();
      return;
    }

    setStatus("submitting");

    const cleanEmail = formData.email.trim().toLowerCase();
    const payload = new FormData();
    payload.append("scope", enquiryType);
    payload.append("name", formData.name.trim());
    payload.append("email", cleanEmail);
    payload.append("message", formData.message.trim());
    payload.append("_replyto", cleanEmail);
    payload.append("_subject", `Portfolio enquiry: ${enquiryType}`);
    payload.append("_gotcha", formData._gotcha);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: payload,
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setFormData({
        name: "",
        email: "",
        message: "",
        _gotcha: "",
      });
      setTouched({});
      setErrors({});
      setDomainHint("");
      formLoadedAt.current = Date.now();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const messageLen = formData.message.trim().length;

  return (
    <section
      className="section-divider relative z-10 py-20 md:py-24"
      id="contactos"
    >
      <div className="section-container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          onMouseMove={handleSpotlightMove}
          className="surface-card bento-card spotlight-card relative overflow-hidden rounded-lg p-6 sm:p-10"
        >
          <div className="horizon-bloom" aria-hidden="true" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <div className="mb-4 inline-flex items-center gap-3">
                <span
                  className="chev-wave font-display hidden text-sm font-bold text-light-primary dark:text-dark-primary sm:inline"
                  aria-hidden="true"
                >
                  &gt;&gt;&gt;
                </span>
                <Badge dot>05 / PROJECT ENQUIRY</Badge>
                <span
                  className="chev-wave font-display hidden text-sm font-bold text-light-primary dark:text-dark-primary sm:inline"
                  style={{ animationDirection: "reverse" }}
                  aria-hidden="true"
                >
                  &lt;&lt;&lt;
                </span>
              </div>

              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Start a Conversation
              </h2>
              <p className="text-muted-theme mt-2 text-sm sm:text-base">
                Select a scope and share your brief. Your enquiry is sent
                directly without exposing personal contact details.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <input
                type="text"
                name="_gotcha"
                value={formData._gotcha}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div>
                <span className="text-muted-theme mb-2 block text-xs font-bold uppercase tracking-wider">
                  Enquiry Scope
                </span>
                <div className="flex flex-wrap gap-2">
                  {ENQUIRY_TYPES.map((type) => {
                    const isSelected = enquiryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEnquiryType(type)}
                        className={`min-h-[38px] rounded-full border px-4 text-xs font-bold transition ${
                          isSelected
                            ? "border-transparent bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary"
                            : "border-light-outline bg-light-surface-alt text-muted-theme hover:border-rosso-corsa/50 dark:border-dark-outline dark:bg-dark-background"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider"
                  >
                    Full Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    autoCapitalize="words"
                    maxLength={50}
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Aarav Sharma"
                    className={`w-full rounded-md border bg-light-surface-alt px-4 py-3 text-base outline-none transition focus:ring-2 dark:bg-dark-background sm:text-sm ${
                      errors.name
                        ? "border-rosso-corsa focus:ring-rosso-corsa/25"
                        : "border-light-outline focus:border-light-primary focus:ring-rosso-corsa/20 dark:border-dark-outline dark:focus:border-dark-primary"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-light-primary dark:text-dark-primary">
                      <MaterialIcon name="error" size={14} className="shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider"
                  >
                    Your Email
                  </label>
                  <input
                    ref={emailInputRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    maxLength={254}
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@example.com"
                    className={`w-full rounded-md border bg-light-surface-alt px-4 py-3 text-base outline-none transition focus:ring-2 dark:bg-dark-background sm:text-sm ${
                      errors.email
                        ? "border-rosso-corsa focus:ring-rosso-corsa/25"
                        : "border-light-outline focus:border-light-primary focus:ring-rosso-corsa/20 dark:border-dark-outline dark:focus:border-dark-primary"
                    }`}
                  />
                  {domainHint && !errors.email && (
                    <button
                      type="button"
                      onClick={() => {
                        const local = formData.email.split("@")[0];
                        setFormData((prev) => ({
                          ...prev,
                          email: `${local}@${domainHint}`,
                        }));
                        setDomainHint("");
                      }}
                      className="mt-1.5 text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary"
                    >
                      Did you mean {domainHint}?
                    </button>
                  )}
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-light-primary dark:text-dark-primary">
                      <MaterialIcon name="error" size={14} className="shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-bold uppercase tracking-wider"
                  >
                    Project Brief
                  </label>
                  {messageLen >= 750 && (
                    <span className="text-muted-theme text-xs tabular-nums">
                      {messageLen} / 1000
                    </span>
                  )}
                </div>
                <textarea
                  ref={messageInputRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={1000}
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Share your goals, timeline, or questions"
                  className={`w-full resize-y rounded-md border bg-light-surface-alt px-4 py-3 text-base outline-none transition focus:ring-2 dark:bg-dark-background sm:text-sm ${
                    errors.message
                      ? "border-rosso-corsa focus:ring-rosso-corsa/25"
                      : "border-light-outline focus:border-light-primary focus:ring-rosso-corsa/20 dark:border-dark-outline dark:focus:border-dark-primary"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-light-primary dark:text-dark-primary">
                    <MaterialIcon name="error" size={14} className="shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={status === "submitting"}
                  className="w-full rounded-full disabled:cursor-not-allowed disabled:opacity-60 sm:flex-1"
                >
                  <MaterialIcon name="send" size={17} />
                  <span>
                    {status === "submitting" ? "Sending..." : "Send Enquiry"}
                  </span>
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  href={PROFILE_URL}
                  external
                  className="w-full rounded-full sm:w-auto"
                >
                  <MaterialIcon name="code" size={17} />
                  <span>GitHub</span>
                </Button>
              </div>

              <div aria-live="polite">
                {status === "success" && (
                  <div className="flex items-center gap-2 rounded-md border border-light-success/40 bg-light-success/10 px-4 py-3 text-xs font-semibold text-light-success dark:border-dark-success/40 dark:bg-dark-success/10 dark:text-dark-success">
                    <MaterialIcon
                      name="check_circle"
                      size={17}
                      className="shrink-0"
                    />
                    <span>Enquiry sent. I will reply to your email.</span>
                  </div>
                )}
                {status === "error" && (
                  <div className="flex items-center gap-2 rounded-md border border-rosso-corsa/40 bg-rosso-corsa/10 px-4 py-3 text-xs font-semibold text-light-primary dark:text-dark-primary">
                    <MaterialIcon name="error" size={17} className="shrink-0" />
                    <span>
                      Could not send. Check your connection and try again.
                    </span>
                  </div>
                )}
              </div>

              <p className="text-muted-theme flex items-center justify-center gap-1.5 text-center text-[11px]">
                <MaterialIcon name="shield" size={14} />
                <span>
                  Used only to reply to your enquiry. Spam checks are enabled.
                </span>
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
});
