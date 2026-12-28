"use client";
import { signal } from "@/components/site/Signals";

import { usePathname } from "next/navigation";
import {
  Copy,
  Check,
  X,
  ArrowUp,
  Phone,
  RotateCcw,
  Square,
  ArrowUpRight,
  Zap,
} from "lucide-react";
import { gasEmergency, gasEmergencyAdvice } from "@/lib/gasEmergency";
import { serviceForPage, serviceForQuestion } from "./service";
import { jobs, requestPath } from "@/components/site/jobs";
import styles from "./assistant.module.css";
import Link from "@/components/site/SiteLink";
import {
  ChangeEvent,
  FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

type ChatRole = "user" | "assistant";
type ChatSourceKind = "pricing" | "brochure" | "contracts" | "seo";

type ChatMessage = {
  id: string;
  role: ChatRole;
  text: string;
  sources?: string[];
  sourceKinds?: ChatSourceKind[];
  confidence?: "low" | "medium" | "high";
  isTyping?: boolean;
  interrupted?: boolean;
  sequence: number;
};

type ChatbotStreamChunkEvent = {
  type: "chunk";
  delta: string;
};

type ChatbotStreamFinalEvent = {
  type: "final";
  sources: string[];
  suggestions: string[];
  confidence: "low" | "medium" | "high";
  sourceKinds: ChatSourceKind[];
};

type ChatbotStreamErrorEvent = {
  type: "error";
  error: string;
};

type ChatbotStreamEvent =
  ChatbotStreamChunkEvent | ChatbotStreamFinalEvent | ChatbotStreamErrorEvent;

type LeadFormState = {
  name: string;
  email: string;
  phone: string;
  postcode: string;
  service: string;
  note: string;
};

const topics = [
  ["Boiler service", "How much does a boiler service cost?"],
  ["Urgent repairs", "How do I arrange an urgent call-out?"],
  ["Landlord checks", "What does a landlord CP12 check cost?"],
  ["Home cover", "Compare GEO Starter and GEO Complete cover."],
  ["Areas we cover", "Which areas do you cover and when can I call?"],
  ["Call-out prices", "What are your call-out rates?"],
];
function sourceName(path: string) {
  if (path === "/about#gas-safe") return "Check our Gas Safe registration";
  if (path === "/gas-engineer-london#gas-turned-off")
    return "After the emergency visit";
  if (path === "/gas-engineer-london#home-pricing")
    return "London repair costs";
  if (path === "/#home-reviews") return "Customer reviews";
  if (path === "/gas-supplier-london") return "Find my gas supplier";
  if (path === "/contracts") return "Home cover";
  if (path === "/contact") return "Contact the team";
  return path
    .slice(1)
    .replaceAll("-", " ")
    .replace(/^./, (c) => c.toUpperCase());
}
export default function GeoChatbotSection() {
  return usePathname().startsWith("/admin") ? null : <ChatDialog />;
}
function ChatDialog() {
  const { content } = useSiteContent();
  const chatbotContent = content.chatbot;
  const page = usePathname().slice(1);
  const panel = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const initialMessageText =
    "Hi, I’m Geo, the Geo Gas AI assistant. What can I help you with today?";
  const initialMessage: ChatMessage = {
    id: "initial-assistant",
    role: "assistant",
    text: initialMessageText,
    sequence: 0,
  };

  const defaultLeadForm = useMemo<LeadFormState>(
    () => ({
      name: "",
      email: "",
      phone: "",
      postcode: "",
      service: "",
      note: "",
    }),
    [],
  );

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    initialMessage,
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [leadForm, setLeadForm] = useState<LeadFormState>(defaultLeadForm);
  const [leadStatus, setLeadStatus] = useState<"idle" | "sending" | "success">(
    "idle",
  );
  const [leadError, setLeadError] = useState<string | null>(null);

  const [showLeadForm, setShowLeadForm] = useState(false);
  const messagesRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const dialog = panel.current;
    function show() {
      if (!dialog || dialog.open) return;
      dialog.showModal();
      dialog
        .querySelector<HTMLButtonElement>('[aria-label="Close assistant"]')
        ?.focus({ preventScroll: true });
      setOpen(true);
    }
    function reveal() {
      if (location.hash === "#assistant") show();
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    window.addEventListener("geogas:assistant", show);
    return () => {
      window.removeEventListener("hashchange", reveal);
      window.removeEventListener("geogas:assistant", show);
      abortRef.current?.abort();
    };
  }, []);
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport) return;
    function fit() {
      const d = panel.current;
      if (!d || !viewport) return;
      setCompact(viewport.height < 510);
      d.style.setProperty("--vh", viewport.height + "px");
      d.style.setProperty("--vy", viewport.offsetTop + "px");
    }
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
    };
  }, [open]);
  useEffect(() => {
    const node = messagesRef.current;
    if (!node || !open) return;
    // Keep the start of the latest answer visible when the keyboard opens or
    // the customer turns the phone sideways. Leave the callback form alone.
    function align() {
      if (!node) return;
      node.scrollTop = showLeadForm
        ? 0
        : Math.min(
            node.scrollHeight,
            (node.querySelector<HTMLElement>('[role="log"] > div:last-child')
              ?.offsetTop ?? node.scrollHeight) - 12,
          );
    }
    align();
    if (showLeadForm) return;
    const observer = new ResizeObserver(align);
    observer.observe(node);
    return () => observer.disconnect();
  }, [messages, open, showLeadForm, isSending, leadStatus]);

  useEffect(() => {
    if (!showLeadForm || !open) return;
    if (leadStatus === "idle" && !leadError)
      panel.current
        ?.querySelector<HTMLElement>("h3")
        ?.focus({ preventScroll: true });
    if (leadError)
      panel.current
        ?.querySelector('[role="alert"]')
        ?.scrollIntoView({ block: "nearest" });
  }, [showLeadForm, open, leadStatus, leadError]);

  const canSend = useMemo(
    () => inputValue.trim().length > 0 && !isSending,
    [inputValue, isSending],
  );

  const lastAssistantMessage = useMemo(() => {
    return [...messages]
      .reverse()
      .find(
        (message) =>
          message.role === "assistant" &&
          !message.isTyping &&
          message.text.trim().length > 0,
      );
  }, [messages]);

  const lastUserMessage = useMemo(() => {
    return [...messages]
      .reverse()
      .find(
        (message) => message.role === "user" && message.text.trim().length > 0,
      );
  }, [messages]);

  const danger = Boolean(
    lastAssistantMessage &&
    (lastAssistantMessage.text === gasEmergencyAdvice ||
      /0800\s?111\s?999|national gas emergency service/i.test(
        lastAssistantMessage.text,
      )),
  );
  const service = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      const m = messages[i];
      if (m.role !== "user") continue;
      const match = serviceForQuestion(m.text, page);
      if (match) return match;
    }
    return serviceForPage(page);
  }, [messages, page]);
  const previousService = useRef("");
  const openCallback = () => {
    const label = service ? jobs[service].label : "";
    const previous = previousService.current;
    setLeadForm((prev) => ({
      ...prev,
      service:
        !prev.service || prev.service === previous ? label : prev.service,
    }));
    previousService.current = label;
    setShowLeadForm(true);
  };
  const updateAssistantMessage = (
    messageId: string,
    patch: Partial<
      Pick<
        ChatMessage,
        | "text"
        | "sources"
        | "isTyping"
        | "confidence"
        | "sourceKinds"
        | "interrupted"
      >
    >,
  ) => {
    setMessages((prev) =>
      prev.map((message) =>
        message.id === messageId ? { ...message, ...patch } : message,
      ),
    );
  };

  const processStreamLine = (
    line: string,
    assistantId: string,
  ): { done: boolean } => {
    const event = JSON.parse(line) as ChatbotStreamEvent;

    if (event.type === "chunk") {
      setMessages((prev) =>
        prev.map((message) =>
          message.id === assistantId
            ? {
                ...message,
                text: `${message.text}${event.delta}`,
                isTyping: true,
              }
            : message,
        ),
      );
      return { done: false };
    }

    if (event.type === "final") {
      updateAssistantMessage(assistantId, {
        isTyping: false,
        sources: event.sources,
        confidence: event.confidence,
        sourceKinds: event.sourceKinds,
      });
      setSuggestions(event.suggestions.slice(0, 2));
      return { done: true };
    }

    if (event.type === "error") {
      throw new Error(event.error);
    }

    return { done: false };
  };

  const sendMessage = async (rawText?: string) => {
    const text = (rawText ?? inputValue).trim();
    if (!text || isSending || abortRef.current) return;
    if (gasEmergency(text) || danger) {
      const now = messages.length;
      setMessages((prev) => [
        ...prev,
        { id: "q" + now, role: "user", text, sequence: now },
        {
          id: "s" + now,
          role: "assistant",
          text: gasEmergencyAdvice,
          sequence: now,
        },
      ]);
      setInputValue("");
      setSuggestions([]);
      setError(null);
      return;
    }

    const history = messages
      .filter(
        (message) =>
          message.sequence > 0 &&
          !message.interrupted &&
          message.text.trim().length > 0,
      )
      .slice(-8)
      .map((message) => ({
        role: message.role,
        text: message.text.slice(0, 1000),
      }));

    const userMessage: ChatMessage = {
      id: `user-${messages.length}`,
      role: "user",
      text,
      sequence: messages.length,
    };

    const assistantId = `assistant-${messages.length}-stream`;
    const assistantPlaceholder: ChatMessage = {
      id: assistantId,
      role: "assistant",
      text: "",
      isTyping: true,
      sequence: messages.length,
    };

    const abortController = new AbortController();
    abortRef.current = abortController;
    const deadline = window.setTimeout(
      () => abortController.abort("timeout"),
      30000,
    );

    setMessages((prev) => [...prev, userMessage, assistantPlaceholder]);
    setInputValue("");
    setError(null);
    setLeadStatus("idle");
    setLeadError(null);
    setShowLeadForm(false);

    setIsSending(true);

    try {
      const response = await fetch("/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: text, history, page }),
        signal: abortController.signal,
      });

      if (!response.ok) {
        throw new Error(String(response.status));
      }

      if (!response.body) {
        throw new Error("No streamed response body received.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let hasFinal = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          const { done: streamDone } = processStreamLine(trimmed, assistantId);
          if (streamDone) {
            hasFinal = true;
          }
        }
      }

      const remaining = buffer.trim();
      if (remaining) {
        const { done: streamDone } = processStreamLine(remaining, assistantId);
        if (streamDone) {
          hasFinal = true;
        }
      }

      if (!hasFinal) {
        throw new Error("Interrupted");
      }
    } catch (sendError) {
      const aborted =
        abortController.signal.aborted &&
        abortController.signal.reason !== "timeout";

      updateAssistantMessage(assistantId, {
        isTyping: false,
        interrupted: true,
        text: aborted
          ? "Response stopped. You can ask another question."
          : "I couldn’t finish that reply. Try again or contact the team.",
      });

      setSuggestions([]);
      setError(
        !aborted && sendError instanceof Error && sendError.message === "429"
          ? "Chat limit reached. Please try later or call our team."
          : null,
      );
    } finally {
      window.clearTimeout(deadline);
      setIsSending(false);
      abortRef.current = null;
    }
  };

  const stopStreaming = () => {
    abortRef.current?.abort();
  };

  const clearConversation = () => {
    if (isSending) return;
    setMessages([initialMessage]);
    setSuggestions([]);
    setInputValue("");
    setError(null);
    setCopiedId(null);
    setLeadForm(defaultLeadForm);
    setLeadStatus("idle");
    setLeadError(null);
    setShowLeadForm(false);
  };

  const copyMessage = async (message: ChatMessage) => {
    if (!message.text.trim()) return;
    try {
      await navigator.clipboard.writeText(message.text);
    } catch {
      setError("Select the text to copy it.");
      return;
    }
    setCopiedId(message.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === message.id ? null : current));
    }, 1500);
  };

  const updateLeadField =
    (field: keyof LeadFormState) =>
    (
      event: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>,
    ) => {
      const value = event.target.value;
      setLeadForm((prev) => ({ ...prev, [field]: value }));
    };

  const submitLead = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (leadStatus === "sending") return;

    const name = leadForm.name.trim();
    const email = leadForm.email.trim();
    const phone = leadForm.phone.trim();
    const postcode = leadForm.postcode.trim();
    const service = leadForm.service.trim();

    if (!name || !email || !phone || !postcode || !service) {
      setLeadError("Name, email, phone, postcode and service are required.");
      return;
    }

    if (gasEmergency(service + " " + leadForm.note)) {
      setShowLeadForm(false);
      void sendMessage("Possible gas leak or CO alarm");
      return;
    }
    setLeadStatus("sending");
    setLeadError(null);

    try {
      const response = await fetch("/api/chatbot/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...leadForm,
          sourceQuestion: lastUserMessage?.text || "",
          sourceAnswer: lastAssistantMessage?.interrupted
            ? ""
            : lastAssistantMessage?.text || "",
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Unable to submit lead right now.");
      }

      signal("assistant_accepted");
      setLeadStatus("success");
      setLeadForm(defaultLeadForm);
    } catch {
      setLeadStatus("idle");
      setLeadError(
        "We couldn’t confirm your request. Please check your details or call us.",
      );
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage();
  };

  const close = () => panel.current?.close();
  const actions = !danger && (
    <div className={styles.actions}>
      <Link href={requestPath(service ?? "")} onClick={close}>
        Request a visit <ArrowUpRight size={16} />
      </Link>
      <a href={content.global.emergencyPhoneHref}>
        <Phone size={15} /> Call 24/7
      </a>
    </div>
  );
  return (
    <dialog
      ref={panel}
      aria-labelledby="chatbot-heading"
      data-compact={compact || undefined}
      className={styles.dialog}
      onClose={() => {
        setOpen(false);
        if (location.hash === "#assistant")
          history.replaceState(
            history.state,
            "",
            location.pathname + location.search,
          );
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className={styles.shell}>
        <div className={styles.header}>
          <span className={styles.badge}>
            <Zap size={24} fill="currentColor" aria-hidden />
          </span>
          <div>
            <h2 id="chatbot-heading">Ask Geo</h2>
            <small>Geo Gas AI assistant</small>
          </div>
          <button
            disabled={isSending || leadStatus === "sending"}
            type="button"
            onClick={clearConversation}
            title="New chat"
            aria-label="New chat"
          >
            <RotateCcw size={19} />
          </button>
          <button type="button" aria-label="Close assistant" onClick={close}>
            <X size={24} />
          </button>
        </div>
        <a className={styles.safety} href="tel:0800111999">
          Smell gas? Go outside. Call 0800 111 999{" "}
          <Phone size={14} aria-hidden />
        </a>
        <div ref={messagesRef} className={styles.scroll}>
          {showLeadForm ? (
            <div className={styles.callback}>
              <button
                type="button"
                disabled={leadStatus === "sending"}
                onClick={() => setShowLeadForm(false)}
              >
                ← Back to chat
              </button>
              <h3 tabIndex={-1}>Request a callback</h3>
              {leadStatus === "success" ? (
                <p role="status">
                  Request sent. Our team will contact you to confirm details.
                </p>
              ) : (
                <>
                  <p>
                    We’ll send your details and the last question and answer to
                    Geo Gas. A visit is only booked once the team confirms it.
                  </p>
                  <form
                    className={styles.lead}
                    id="chatbot-lead-form"
                    onSubmit={submitLead}
                  >
                    <label htmlFor="chatbot-lead-name">
                      Full name
                      <input
                        id="chatbot-lead-name"
                        maxLength={120}
                        autoComplete="name"
                        type="text"
                        value={leadForm.name}
                        onChange={updateLeadField("name")}
                        placeholder={chatbotContent.fieldPlaceholders.name}
                        aria-label="Full name"
                        required
                      />
                    </label>
                    <label htmlFor="chatbot-lead-email">
                      Email address
                      <input
                        id="chatbot-lead-email"
                        maxLength={254}
                        autoComplete="email"
                        type="email"
                        value={leadForm.email}
                        onChange={updateLeadField("email")}
                        placeholder={chatbotContent.fieldPlaceholders.email}
                        aria-label="Email address"
                        required
                      />
                    </label>
                    <label htmlFor="chatbot-lead-phone">
                      Phone number
                      <input
                        id="chatbot-lead-phone"
                        maxLength={40}
                        type="tel"
                        autoComplete="tel"
                        value={leadForm.phone}
                        onChange={updateLeadField("phone")}
                        placeholder={chatbotContent.fieldPlaceholders.phone}
                        aria-label="Phone number"
                        required
                      />
                    </label>
                    <label htmlFor="chatbot-lead-postcode">
                      Postcode
                      <input
                        id="chatbot-lead-postcode"
                        maxLength={24}
                        autoComplete="postal-code"
                        type="text"
                        value={leadForm.postcode}
                        onChange={updateLeadField("postcode")}
                        placeholder={chatbotContent.fieldPlaceholders.postcode}
                        aria-label="Postcode"
                        required
                      />
                    </label>
                    <label htmlFor="chatbot-lead-service">
                      Service required
                      <input
                        id="chatbot-lead-service"
                        maxLength={160}
                        type="text"
                        value={leadForm.service}
                        onChange={updateLeadField("service")}
                        placeholder={chatbotContent.fieldPlaceholders.service}
                        aria-label="Service required"
                        required
                      />
                    </label>
                    <label htmlFor="chatbot-lead-note">
                      Additional details (optional)
                      <textarea
                        id="chatbot-lead-note"
                        maxLength={4000}
                        value={leadForm.note}
                        onChange={updateLeadField("note")}
                        placeholder={chatbotContent.fieldPlaceholders.note}
                        aria-label="Additional details"
                      />
                    </label>
                    <button type="submit" disabled={leadStatus === "sending"}>
                      {leadStatus === "sending"
                        ? chatbotContent.submitLeadLoadingLabel
                        : "Request a callback"}
                    </button>

                    {leadError && (
                      <p role="alert">
                        {leadError}{" "}
                        <a href={content.global.emergencyPhoneHref}>
                          Call the team
                        </a>
                      </p>
                    )}
                  </form>
                </>
              )}
            </div>
          ) : (
            <>
              <div
                role="log"
                aria-label="Chat messages"
                aria-live="polite"
                aria-busy={isSending}
              >
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={m.role === "user" ? styles.user : styles.reply}
                  >
                    <span className="visually-hidden">
                      {m.role === "user" ? "You" : "Geo"}
                    </span>
                    <p>
                      {m.text || "Checking…"}
                      {m.isTyping && <span className={styles.dot} />}
                    </p>
                    {m.role === "assistant" &&
                      m.sequence > 0 &&
                      !m.isTyping && (
                        <div className={styles.sources}>
                          {m.text.includes("0800 111 999") ? (
                            <a href="tel:0800111999">Call 0800 111 999</a>
                          ) : (
                            m.sources
                              ?.filter(
                                (h) =>
                                  /^\/[a-z0-9-]+$/.test(h) ||
                                  h === "/#home-reviews" ||
                                  h === "/about#gas-safe" ||
                                  h === "/gas-engineer-london#gas-turned-off" ||
                                  h === "/gas-engineer-london#home-pricing",
                              )
                              .slice(0, 2)
                              .map((h) => (
                                <Link key={h} href={h} onClick={close}>
                                  {sourceName(h)} <ArrowUpRight size={14} />
                                </Link>
                              ))
                          )}
                          <button
                            type="button"
                            onClick={() => void copyMessage(m)}
                            title="Copy reply"
                            aria-label={
                              copiedId === m.id ? "Copied" : "Copy reply"
                            }
                          >
                            {copiedId === m.id ? (
                              <Check size={16} />
                            ) : (
                              <Copy size={16} />
                            )}
                          </button>
                        </div>
                      )}
                  </div>
                ))}
              </div>
              {error && <p role="alert">{error}</p>}
              {compact && actions}
              {!isSending && !danger && (
                <div className={styles.topics}>
                  {messages.length === 1
                    ? topics.map(([name, prompt]) => (
                        <button
                          type="button"
                          key={name}
                          onClick={() => void sendMessage(prompt)}
                        >
                          {name}
                        </button>
                      ))
                    : suggestions.map((text) => (
                        <button
                          type="button"
                          key={text}
                          onClick={() => void sendMessage(text)}
                        >
                          {text}
                        </button>
                      ))}
                  {lastAssistantMessage?.interrupted &&
                    lastUserMessage &&
                    !error && (
                      <button
                        type="button"
                        onClick={() => void sendMessage(lastUserMessage.text)}
                      >
                        Try again
                      </button>
                    )}
                  {lastUserMessage && leadStatus !== "success" && (
                    <button type="button" onClick={openCallback}>
                      Request a callback
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
        {!showLeadForm && (
          <div className={styles.bottom}>
            {!compact && actions}
            {danger ? (
              <button type="button" onClick={clearConversation}>
                New chat when safe
              </button>
            ) : (
              <form onSubmit={onSubmit} className={styles.composer}>
                <input
                  id="chatbot-question"
                  aria-label="Your question"
                  placeholder="Ask a question…"
                  autoComplete="off"
                  maxLength={1000}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                {isSending ? (
                  <button
                    type="button"
                    aria-label="Stop reply"
                    key="stop"
                    onClick={stopStreaming}
                  >
                    <Square fill="currentColor" size={16} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    aria-label="Send question"
                    key="send"
                    disabled={!canSend}
                  >
                    <ArrowUp size={23} />
                  </button>
                )}
              </form>
            )}
            <small>
              AI can make mistakes. Keep personal details out of chat.
            </small>
          </div>
        )}
      </div>
    </dialog>
  );
}
