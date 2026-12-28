"use client";

import { useState } from "react";
import { gasEmergency } from "@/lib/gasEmergency";
import EmergencyNotice from "./EmergencyNotice";

export default function SearchField({
  query,
  placeholder,
}: {
  query: string;
  placeholder: string;
}) {
  const [hazard, setHazard] = useState(false);
  return (
    <form
      className="site-search__form"
      action="/search"
      method="get"
      role="search"
    >
      <input
        id="site-search-query"
        type="search"
        name="q"
        maxLength={100}
        defaultValue={query}
        placeholder={placeholder}
        onChange={(event) => setHazard(gasEmergency(event.currentTarget.value))}
      />
      <button className="gg-btn" type="submit">
        Search
      </button>
      {hazard && <EmergencyNotice />}
    </form>
  );
}
