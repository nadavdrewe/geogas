// Risk checks run first. Only route routine meter issues and follow-up visits here.
export function gasEnquiry(input: string) {
  const t = input.toLowerCase().replace(/[^a-z0-9]+/g, " ");
  if (
    /\bgas\b/.test(t) &&
    /\b(?:capped|isolated|disconnected|(?:turned|shut|switched|cut) (?:the |my |our )?(?:gas )?(?:supply )?off|after (?:an? )?emergency visit)\b/.test(
      t,
    )
  )
    return "follow-up";
  if (
    /\bgas meter\b/.test(t) &&
    /\b(?:repair\w*|fault\w*|problem\w*|broken|not working|blank|display|screen|top up|stopped working)\b/.test(
      t,
    )
  )
    return "meter";
}
