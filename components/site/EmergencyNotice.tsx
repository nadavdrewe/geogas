import { gasEmergencyAdvice } from "@/lib/gasEmergency";

export default function EmergencyNotice() {
  const [before, after] = gasEmergencyAdvice.split("0800 111 999");
  return (
    <div className="gg-hazard" role="alert">
      <strong>Possible gas emergency? Don’t wait for a reply.</strong>
      {before}
      <a href="tel:0800111999">0800 111 999</a>
      {after}
    </div>
  );
}
