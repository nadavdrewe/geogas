"use client";

import EmergencyNotice from "@/components/site/EmergencyNotice";
import { gasEmergency } from "@/lib/gasEmergency";
import { FormEvent, useId, useState } from "react";
import { isJob, jobs } from "@/components/site/jobs";
import JobPicker, { type ServiceChoice } from "./JobPicker";
import { signal } from "@/components/site/Signals";
import ContactCaptcha, { ContactCaptchaValue } from "./ContactCaptcha";

type CalloutQuoteFormProps = {
  namePlaceholder: string;
  phonePlaceholder?: string;
  emailPlaceholder: string;
  postcodePlaceholder?: string;
  subjectPlaceholder: string;
  messagePlaceholder: string;
  submitLabel: string;
  submitButtonClassName?: string;
  source?: string;
  showFieldLabels?: boolean;
  servicePicker?: ServiceChoice;
};

type SubmitState = {
  status: "idle" | "sending" | "success" | "error";
  message: string;
};

const defaultState: SubmitState = {
  status: "idle",
  message: "",
};

const defaultCaptcha: ContactCaptchaValue = { token: "", answer: "" };

const CalloutQuoteForm = ({
  namePlaceholder,
  phonePlaceholder = "Phone Number",
  emailPlaceholder,
  postcodePlaceholder = "Postcode (optional)",
  subjectPlaceholder,
  messagePlaceholder,
  submitLabel,
  submitButtonClassName = "button-1",
  source = "website-contact-form",
  showFieldLabels = false,
  servicePicker,
}: CalloutQuoteFormProps) => {
  const fieldIdPrefix = useId().replace(/:/g, "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [postcode, setPostcode] = useState("");
  const [customSubject, setCustomSubject] = useState("");
  const service = servicePicker?.value ?? "";
  const job = isJob(service) ? jobs[service] : null;
  const custom = !servicePicker || service === "other";
  const subject = custom ? customSubject : (job?.label ?? "");
  const [message, setMessage] = useState("");
  const [captcha, setCaptcha] = useState<ContactCaptchaValue>(defaultCaptcha);
  const [submitState, setSubmitState] = useState<SubmitState>(defaultState);

  const [captchaVersion, refreshCaptcha] = useState(0);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitState.status === "sending") {
      return;
    }

    if (!captcha.token || !captcha.answer.trim()) {
      setSubmitState({
        status: "error",
        message: "Please complete the security check.",
      });
      return;
    }

    setSubmitState({ status: "sending", message: "Sending your request..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          email,
          postcode,
          subject,
          message,
          source,
          captchaToken: captcha.token,
          captchaAnswer: captcha.answer,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (response.status === 403) refreshCaptcha((v) => v + 1);
        setSubmitState({
          status: "error",
          message:
            response.status === 403
              ? "Please answer the new security question and try again. Your details are still here."
              : payload.error || "Unable to submit request right now.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          payload.message || "Thanks, your request has been sent successfully.",
      });
      signal("enquiry_accepted");
      refreshCaptcha((v) => v + 1);
      setName("");
      setPhone("");
      setEmail("");
      setPostcode("");
      setCustomSubject("");
      servicePicker?.onChange("");
      setMessage("");
    } catch {
      setSubmitState({
        status: "error",
        message: "Unable to submit request right now.",
      });
    }
  };

  const FieldLabel = ({
    field,
    children,
    optional = false,
  }: {
    field: string;
    children: string;
    optional?: boolean;
  }) =>
    showFieldLabels ? (
      <label
        className="contact__form-label"
        htmlFor={`${fieldIdPrefix}-${field}`}
      >
        {children}
        {optional ? (
          <span>Optional</span>
        ) : (
          <strong aria-hidden="true">Required</strong>
        )}
      </label>
    ) : null;

  return (
    <form
      className={
        showFieldLabels
          ? "contact__form contact__form--labelled"
          : "contact__form"
      }
      onSubmit={handleSubmit}
      onChange={() => {
        if (submitState.status === "success") setSubmitState(defaultState);
      }}
      aria-busy={submitState.status === "sending"}
      aria-label={servicePicker ? undefined : "Request a call-out or quote"}
      aria-labelledby={servicePicker ? "gg-request-heading" : undefined}
    >
      <div className="row">
        {servicePicker && (
          <div className="col-md-12 mb-30">
            <JobPicker id={`${fieldIdPrefix}-service`} {...servicePicker} />
          </div>
        )}
        {custom && (
          <div className="col-md-12 mb-30">
            <div className="contact__form-area-item">
              <FieldLabel field="subject" optional>
                {servicePicker ? "Your enquiry" : "Service required"}
              </FieldLabel>
              <input
                type="text"
                id={`${fieldIdPrefix}-subject`}
                name="subject"
                maxLength={160}
                value={customSubject}
                onChange={(event) => setCustomSubject(event.target.value)}
                placeholder={
                  servicePicker
                    ? "Describe the job in a few words"
                    : subjectPlaceholder
                }
                aria-label={servicePicker ? "Your enquiry" : "Service required"}
              />
            </div>
          </div>
        )}
        <div className="col-md-12 mb-30">
          <div className="contact__form-area-item">
            <FieldLabel field="message">What can we help with?</FieldLabel>
            <textarea
              id={`${fieldIdPrefix}-message`}
              name="message"
              rows={3}
              maxLength={4000}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={
                service === "other"
                  ? "How can our team help?"
                  : (job?.prompt ?? messagePlaceholder)
              }
              aria-label="What can we help with?"
              required
            ></textarea>
            {(gasEmergency(message) ||
              (custom && gasEmergency(customSubject))) && <EmergencyNotice />}
          </div>
        </div>
        <div className="col-md-6 mb-30">
          <div className="contact__form-area-item">
            <FieldLabel field="name">Full name</FieldLabel>
            <input
              type="text"
              id={`${fieldIdPrefix}-name`}
              name="name"
              maxLength={120}
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={servicePicker ? undefined : namePlaceholder}
              aria-label="Full name"
              required
            />
          </div>
        </div>
        <div className="col-md-6 mb-30">
          <div className="contact__form-area-item">
            <FieldLabel field="phone">Phone number</FieldLabel>
            <input
              type="tel"
              id={`${fieldIdPrefix}-phone`}
              name="phone"
              maxLength={40}
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder={servicePicker ? undefined : phonePlaceholder}
              aria-label="Phone number"
              required
            />
          </div>
        </div>
        <div className="col-md-6 mb-30">
          <div className="contact__form-area-item">
            <FieldLabel field="email">Email address</FieldLabel>
            <input
              type="email"
              id={`${fieldIdPrefix}-email`}
              name="email"
              maxLength={254}
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={servicePicker ? undefined : emailPlaceholder}
              aria-label="Email address"
              required
            />
          </div>
        </div>
        <div className="col-md-6 mb-30">
          <div className="contact__form-area-item">
            <FieldLabel field="postcode" optional>
              Postcode
            </FieldLabel>
            <input
              type="text"
              id={`${fieldIdPrefix}-postcode`}
              name="postcode"
              maxLength={24}
              autoComplete="postal-code"
              value={postcode}
              onChange={(event) => setPostcode(event.target.value)}
              placeholder={servicePicker ? undefined : postcodePlaceholder}
              aria-label="Postcode"
            />
          </div>
        </div>
        <div className="col-md-12 mb-30">
          <div className="contact__form-area-item">
            <ContactCaptcha
              key={captchaVersion}
              value={captcha}
              onChange={setCaptcha}
            />
          </div>
        </div>
        <div className="col-md-12">
          <div className="contact__form-area-item">
            <button
              className={submitButtonClassName}
              type="submit"
              disabled={submitState.status === "sending"}
            >
              {submitState.status === "sending" ? "Sending..." : submitLabel}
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
          </div>
        </div>
      </div>
    </form>
  );
};

export default CalloutQuoteForm;
