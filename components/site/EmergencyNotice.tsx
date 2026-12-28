import { gasEmergencyStart, gasEmergencyAfterCall } from "@/lib/gasEmergency";

export default function EmergencyNotice() {
  return (
    <div className="gg-hazard" role="alert">
      <strong>Possible gas emergency? Don’t wait for a reply.</strong>
      {gasEmergencyStart}
      <a href="tel:0800111999">Call 0800 111 999</a>
      {gasEmergencyAfterCall}
    </div>
  );
}
