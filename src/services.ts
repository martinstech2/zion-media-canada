import { Blocks, BrainCircuit, Cloud, Video } from "lucide-react";

export const services = [
  {
    id: "ai",
    label: "AI & Automation",
    title: "Applied AI & Automation",
    icon: BrainCircuit,
    image: "collaboration",
    alt: "Colleagues reviewing a workflow together on a laptop",
    intro: "Give staff a quicker way to find answers and spend less time retyping the same information.",
    details: [
      "Build an assistant that answers from approved internal documents and cites each source.",
      "Extract details from incoming forms and route exceptions to a person for review.",
      "Test the workflow with your team, train staff and support the rollout.",
    ],
    focus: "AI",
  },
  {
    id: "cloud",
    label: "Cloud & Managed IT",
    title: "Cloud & Managed IT",
    icon: Cloud,
    image: "datacentre",
    alt: "A data centre aisle lined with server racks",
    intro:
      "Make it straightforward for a new employee to sign in, find shared files and get help when something goes wrong.",
    details: [
      "Set up Microsoft 365 or Google Workspace and migrate mail, files and collaboration tools.",
      "Manage accounts, access permissions and backup schedules.",
      "Plan infrastructure maintenance and help desk coverage around agreed support hours.",
    ],
    focus: "IT",
  },
  {
    id: "software",
    label: "Software Integration",
    title: "Software & Systems Integration",
    icon: Blocks,
    image: "development",
    alt: "A software project open in a code editor on a laptop",
    intro:
      "Connect intake, approvals and reporting so a client can submit information once and your team can follow it through.",
    details: [
      "Build client portals, digital forms and dashboards for your processes.",
      "Connect your CRM and document management system to automate handoffs.",
      "Implement and test the software, then hand over technical documentation and training.",
    ],
    focus: "software",
  },
  {
    id: "production",
    label: "Live Production",
    title: "Live Streaming & Video Production",
    icon: Video,
    image: "broadcast",
    alt: "Camera operator and suspended cinema camera at a conference",
    intro:
      "Bring a conference, AGM or training session to the people in the room and everyone joining online.",
    details: [
      "Plan multi-camera HD or 4K filming, live switching and remote speaker rehearsals.",
      "Stream the event, record individual sessions and edit highlights.",
      "Prepare private replays, reviewed captions and shorter training videos.",
    ],
    focus: "production",
  },
] as const;
export const libraryName = "AI Event & Training Library";
export const options: string[] = [...services.map((s) => s.title), libraryName, "Help me choose"];
export const indiaUrl = "https://zionmediait.com/";
