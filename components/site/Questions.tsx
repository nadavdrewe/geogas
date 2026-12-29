"use client";

import EmergencyNotice from "@/components/site/EmergencyNotice";
import { gasEmergency } from "@/lib/gasEmergency";
import { useEffect } from "react";
import { useHistoryFilter } from "./useHistoryFilter";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { customerQuestions } from "@/lib/customerQuestions";
import Link from "./SiteLink";

function searchWords(text: string) {
  return text
    .toLowerCase()
    .replace(/\b(repair|cost|price|engineer|boiler)s\b/g, "$1")
    .replace(/call[ -]?out/g, "callout")
    .split(/[^a-z0-9£]+/)
    .filter(Boolean);
}

export default function Questions() {
  const { content } = useSiteContent();
  const [filter, setFilter] = useHistoryFilter("faqFilter");
  const questions = customerQuestions(content);
  const query = filter.toLowerCase().trim();
  const hazard = gasEmergency(query);
  const terms = searchWords(query);
  const results = hazard
    ? []
    : questions.filter((item) => {
        const text = [item.question, item.answer, item.link?.label].join(" ");
        const words = searchWords(text);
        return (
          !query ||
          text.toLowerCase().includes(query) ||
          (terms.length > 0 &&
            terms.every((term) => words.some((word) => word.startsWith(term))))
        );
      });
  useEffect(() => {
    function revealAnswer() {
      const target = document.getElementById(location.hash.slice(1));
      if (
        target instanceof HTMLDetailsElement &&
        target.id.startsWith("faq-item-")
      ) {
        setFilter("");
        target.open = true;
        requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
      }
    }
    revealAnswer();
    window.addEventListener("hashchange", revealAnswer);
    return () => window.removeEventListener("hashchange", revealAnswer);
  }, [setFilter]);
  return (
    <div className="gg-faq">
      <div className="gg-filter">
        <label htmlFor="question-search">Search questions and answers</label>
        <input
          id="question-search"
          type="search"
          maxLength={100}
          placeholder="Try repair cost, hot water or CP12"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        {hazard ? (
          <EmergencyNotice />
        ) : (
          <span role="status">
            {query ? (
              results.length ? (
                results.length + " of " + questions.length + " questions"
              ) : (
                <>
                  No matches. Try a different word or{" "}
                  <Link href="/contact#request">contact the team</Link>.
                </>
              )
            ) : (
              ""
            )}
          </span>
        )}
      </div>
      {questions.map((item) => (
        <details
          hidden={!results.includes(item)}
          key={item.number}
          id={"faq-item-" + item.number}
        >
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
          {item.link && (
            <p>
              <Link className="gg-text" href={item.link.href}>
                {item.link.label} →
              </Link>
            </p>
          )}
        </details>
      ))}
    </div>
  );
}
