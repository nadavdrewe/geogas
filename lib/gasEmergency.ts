// Available without a network round trip. See SGN's smell-gas advice and
// NHS carbon monoxide poisoning guidance for England.
export const gasEmergencyStart =
  "Get everyone outside immediately. Avoid flames and electrical switches. Use a phone only once outside. From a safe place, phone the National Gas Emergency Service.";
export const gasEmergencyAfterCall =
  "Stay out until told it’s safe. For immediate danger, breathing difficulty, confusion, weakness, chest or muscle pain, or collapse call 999. If you think you’ve been exposed to carbon monoxide, seek urgent medical advice via NHS 111.";

export const gasEmergencyAdvice =
  gasEmergencyStart + " Call 0800 111 999. " + gasEmergencyAfterCall;

export function gasEmergency(input: string) {
  const t = input.toLowerCase().replace(/[^a-z0-9]+/g, " ");
  const damage =
    /\bgas (?:supply )?(?:pipe(?:work)?|line|meter|service pipe)\b.{0,28}\b(?:leak|damag|unsafe|cut through|punctur|crack|hit\b)/.test(
      t,
    ) ||
    /\b(?:damaged|unsafe|hit|cut through|punctured|drilled (?:into|through)|cracked)\b.{0,16}\bgas (?:supply )?(?:pipe(?:work)?|line|meter)\b/.test(
      t,
    );
  const supplyLoss =
    /\b(?:unexpected(?:ly)? (?:lost|loss of) (?:my |our |the )?gas supply|gas supply (?:has )?(?:suddenly stopped|stopped unexpectedly|gone off unexpectedly))\b/.test(
      t,
    );
  if (damage || supplyLoss) return true;
  if (
    /\b(?:gas (?:is |has been |was )?(?:left on|leak|smell|escap|hiss|emergency)|leak\w* (?:of )?gas|(?:smell|sniff|odour|odor|hiss)\w* .{0,45}gas\b|gas\b.{0,32}(?:smell|odour|odor|hissing|leaking)|rotten eggs?|boiler fumes|fumes from|gas (?:hob|cooker|stove|burner) (?:was |is )?left on|left .{0,20}gas (?:hob |cooker |stove |burner )?on|gas (?:has been |is )?escaping|hiss\w* .{0,18}meter|gas alarm|gas detector .{0,12}(?:beep|sound|going off)|alarm going off|monoxide poisoning)/.test(
      t,
    )
  )
    return true;
  const co =
    /\b(?:carbon monoxide|co alarms?|co detectors?|co leak|co poisoning|co monitor)\b/.test(
      t,
    );
  if (!co) return false;
  return (
    /\b(?:beep|chirp|ring|sound|flash|trigger|activat|went off|goes off|going off|gone off|alert|suspect|expos|symptom|dizz|headache|sick|unwell|leak|poison|help|urgent)/.test(
      t,
    ) ||
    !/\b(?:buy|sell|price|cost|how much|install|fit|supply|supplie|quote|purchase)\b/.test(
      t,
    )
  );
}
