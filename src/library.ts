export const samples = [
  {
    title: "Staff onboarding workshop",
    type: "Recording",
    position: "05:20",
    thumbnail: "workshop",
    summary: "Account setup and the first week of training.",
    excerpt:
      "Start on the team portal. Sign in with your work account, then open the onboarding checklist to see your first week of training.",
    keywords: "employees new hire orientation access video login staff training checklist first-week",
  },
  {
    title: "Audio equipment setup",
    type: "Recording",
    position: "12:40",
    thumbnail: "sound",
    summary: "Preparing microphones and testing venue sound.",
    excerpt:
      "Check each microphone separately. Ask the remote speaker to join the sound check, then play back a short test recording through headphones.",
    keywords: "microphones mic AV live video audio soundcheck",
  },
  {
    title: "Venue safety checklist",
    type: "Document",
    position: "Page 2",
    thumbnail: null,
    summary: "Emergency contacts, exits and pre-event checks.",
    excerpt:
      "Before opening the doors, confirm the venue contact, locate accessible exits and share the meeting point with the event team.",
    keywords: "document pdf safety plan event checklist evacuation contacts",
  },
] as const;
export type Scope = "All" | "Recording" | "Document";
export function findSamples(query: string, scope: Scope) {
  const words = query.toLowerCase().trim().split(/\s+/u).filter(Boolean);
  return samples.filter((s) => {
    const search = [s.title, s.type, s.summary, s.excerpt, s.keywords, s.position]
      .join(" ")
      .toLowerCase();
    return (scope === "All" || scope === s.type) && words.every((word) => search.includes(word));
  });
}
