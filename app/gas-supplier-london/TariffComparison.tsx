"use client";

import { useState } from "react";
import styles from "./supplier.module.css";

const money = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});
const empty = ["", "", "", "", ""];
const fields = [
  "Annual gas use (kWh)",
  "Unit rate (p/kWh)",
  "Standing charge (p/day)",
];
// UK bills group annual kWh in thousands. Rates can have fractional pence.
function valid(value: string, index: number) {
  return index === 0
    ? /^(?:\d{1,7}|\d{1,3},\d{3}|\d,\d{3},\d{3})$/.test(value)
    : /^(?:\d{1,3}(?:[.,]\d{0,5})?|[.,]\d{1,5})$/.test(value);
}

export default function TariffComparison() {
  const [values, setValues] = useState(empty);
  const ready = values.every(valid);
  const usage = Number(values[0].replaceAll(",", ""));
  // Keep rates in hundred-thousandths of a penny until the final rounding.
  function rate(value: string) {
    return Math.round(Number(value.replace(",", ".")) * 100000);
  }
  const cost = (unit: string, daily: string) =>
    Math.round((usage * rate(unit) + 365 * rate(daily)) / 100000);
  const a = cost(values[1], values[2]);
  const b = cost(values[3], values[4]);

  function field(index: number, label: string) {
    const invalid = values[index] !== "" && !valid(values[index], index);
    return (
      <label className={styles.field}>
        {label}
        <input
          type="text"
          inputMode={index === 0 ? "numeric" : "decimal"}
          autoComplete="off"
          spellCheck={false}
          value={values[index]}
          aria-invalid={invalid}
          aria-describedby={invalid ? "rate-help-" + index : undefined}
          onChange={(event) => {
            const next = [...values];
            next[index] = event.target.value.trim();
            setValues(next);
          }}
        />
        {invalid && (
          <small id={"rate-help-" + index}>
            {index === 0
              ? "Enter whole kWh, up to 7 digits. For example, 10,000 or 10000."
              : "Enter pence from 0 to 999.99999 without a currency symbol."}
          </small>
        )}
      </label>
    );
  }
  return (
    <div
      className={styles.calculator}
      role="group"
      aria-label="Gas tariff calculator"
    >
      {field(0, fields[0])}
      <div className={styles.offers}>
        {["A", "B"].map((name, i) => (
          <fieldset key={name}>
            <legend>Offer {name}</legend>
            {field(1 + i * 2, fields[1])}
            {field(2 + i * 2, fields[2])}
          </fieldset>
        ))}
      </div>
      <div role="status" aria-atomic="true" className={styles.totals}>
        {ready ? (
          <>
            <span>
              Offer A {money.format(a / 100)} · Offer B {money.format(b / 100)}
            </span>
            <strong>
              {a === b
                ? "Both offers cost the same over a year."
                : "Offer " +
                  (a < b ? "A" : "B") +
                  " costs " +
                  money.format(Math.abs(a - b) / 100) +
                  " less over a year."}
            </strong>
          </>
        ) : (
          "Enter all five figures to see both annual estimates."
        )}
      </div>
      <button type="button" onClick={() => setValues(empty)}>
        Clear figures
      </button>
    </div>
  );
}
