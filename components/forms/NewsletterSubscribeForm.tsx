"use client";

import { FormEvent, useId, useState } from "react";

type NewsletterSubscribeFormProps = {
  namePlaceholder?: string;
  phonePlaceholder?: string;
  placeholder: string;
  buttonLabel: string;
  buttonClassName?: string;
  source?: string;
};

type SubmitState = {
  status: "idle" | "sending" | "success" | "error";
  message: string;
};

const defaultState: SubmitState = {
  status: "idle",
  message: "",
};

const NewsletterSubscribeForm = ({
  namePlaceholder = "Full Name",
  phonePlaceholder = "Phone Number",
  placeholder,
  buttonLabel,
  buttonClassName = "button-2",
  source = "website-newsletter-form",
}: NewsletterSubscribeFormProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>(defaultState);
  const formId = useId();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitState.status === "sending") {
      return;
    }

    setSubmitState({ status: "sending", message: "Submitting..." });

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          email,
          source,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setSubmitState({
          status: "error",
          message: payload.error || "Unable to subscribe right now.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message: payload.message || "Thanks, we’ve received your request for email updates.",
      });
      setEmail("");
      setName("");
      setPhone("");
    } catch {
      setSubmitState({
        status: "error",
        message: "Unable to subscribe right now.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="newsletter-subscribe-form" aria-label="Subscribe to Geo Gas updates" aria-busy={submitState.status === "sending"}>
      <label htmlFor={`${formId}-name`}>Full name
      <input
        id={`${formId}-name`}
        autoComplete="name"
        type="text"
        name="name"
        maxLength={120}
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder={namePlaceholder}
        aria-label="Full name"
        required
      />
      </label>
      <label htmlFor={`${formId}-phone`}>Phone number
      <input
        id={`${formId}-phone`}
        autoComplete="tel"
        type="tel"
        name="phone"
        maxLength={40}
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        placeholder={phonePlaceholder}
        aria-label="Phone number"
        required
      />
      </label>
      <label htmlFor={`${formId}-email`}>Email address
      <input
        id={`${formId}-email`}
        autoComplete="email"
        type="email"
        name="email"
        maxLength={254}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder={placeholder}
        aria-label="Email address"
        required
      />
      </label>
      <button
        className={buttonClassName}
        type="submit"
        disabled={submitState.status === "sending"}
      >
        {submitState.status === "sending" ? "Submitting..." : buttonLabel}
      </button>
      {submitState.status !== "idle" ? (
        <p
          role="status"
          aria-live="polite"
          className={
            "contact__form-feedback " +
            (submitState.status === "success" ? "is-success" : "") +
            (submitState.status === "error" ? " is-error" : "")
          }
        >
          {submitState.message}
        </p>
      ) : null}
    </form>
  );
};

export default NewsletterSubscribeForm;
