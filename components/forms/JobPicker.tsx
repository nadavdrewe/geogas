"use client";

import JobArt from "@/components/site/JobArt";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { CalendarCheck, ChevronDown } from "lucide-react";
import { isJob, jobs } from "@/components/site/jobs";

export type ServiceChoice = {
  value: string;
  onChange: (key: string) => void;
};

// Only the preselection depends on the URL. The controls can render statically.
function JobFromLink({ onChange }: Pick<ServiceChoice, "onChange">) {
  const service = useSearchParams().get("service") ?? "";
  useEffect(() => {
    onChange(isJob(service) ? service : "");
  }, [service, onChange]);
  return null;
}

export default function JobPicker({
  id,
  value,
  onChange,
}: ServiceChoice & { id: string }) {
  const job = isJob(value) ? jobs[value] : null;
  const fallbackLabel =
    value === "other" ? "Other enquiry" : "Choose a service";

  return (
    <div className="gg-picker">
      <Suspense fallback={null}>
        <JobFromLink onChange={onChange} />
      </Suspense>
      {job ? (
        <JobArt art={job.art} />
      ) : (
        <span className="gg-calendar">
          <CalendarCheck size={32} aria-hidden="true" />
        </span>
      )}
      <div>
        <label htmlFor={id} className="contact__form-label">
          Service <span>Optional</span>
        </label>
        <div className="gg-select">
          <span aria-hidden="true">{job?.label ?? fallbackLabel}</span>
          <select
            id={id}
            name="service"
            value={value}
            onChange={(event) => onChange(event.target.value)}
          >
            <option value="">Choose a service</option>
            {Object.entries(jobs).map(([key, job]) => (
              <option key={key} value={key}>
                {job.label}
              </option>
            ))}
            <option value="other">Other enquiry</option>
          </select>
          <ChevronDown size={18} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
