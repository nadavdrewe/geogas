"use client";

import { useEffect, useState } from "react";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { customerQuestions } from "@/lib/customerQuestions";

export default function Questions() {
  const { content } = useSiteContent();
  const [filter, setFilter] = useState("");
  const questions = customerQuestions(content);
  const query = filter.toLowerCase().trim();
  const results = questions.filter((item) =>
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
  }, []);
  return (
    <div className="gg-faq">
      <div className="gg-filter">
        <label htmlFor="question-search">Search questions and answers</label>
        <input
          id="question-search"
          type="search"
          placeholder="Try CP12, service or exclusions"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <span role="status">
          {query
            ? results.length
              ? results.length + " of " + questions.length + " questions"
              : "No matches. Try a different word or contact the team."
            : ""}
        </span>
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
