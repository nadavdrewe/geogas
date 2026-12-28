"use client";

import EmergencyNotice from "@/components/site/EmergencyNotice";
import { gasEmergency } from "@/lib/gasEmergency";
import { useEffect } from "react";
import { useHistoryFilter } from "./useHistoryFilter";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { customerQuestions } from "@/lib/customerQuestions";

export default function Questions() {
  const { content } = useSiteContent();
  const [filter, setFilter] = useHistoryFilter("faqFilter");
  const questions = customerQuestions(content);
  const query = filter.toLowerCase().trim();
  const hazard = gasEmergency(query);
  const results = hazard
    ? []
    : questions.filter((item) =>
        (item.question + " " + item.answer).toLowerCase().includes(query),
      );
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
          placeholder="Try CP12, service or exclusions"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        {hazard ? (
          <EmergencyNotice />
        ) : (
          <span role="status">
            {query
              ? results.length
                ? results.length + " of " + questions.length + " questions"
                : "No matches. Try a different word or contact the team."
              : ""}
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
        </details>
      ))}
    </div>
  );
}
