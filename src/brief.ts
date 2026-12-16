import { options } from "./services";
export type Brief = {
  organization: string;
  contactName: string;
  email: string;
  phone: string;
  service: string;
  method: string;
  details: string;
};
export type Errors = Partial<Record<keyof Brief, string>>;
export const initialBrief: Brief = {
  organization: "",
  contactName: "",
  email: "",
  phone: "",
  service: "",
  method: "",
  details: "",
};
export function validate(data: Brief): Errors {
  const errors: Errors = {};
  if (!data.organization.trim()) errors.organization = "Enter your organization’s name.";
  if (!data.contactName.trim()) errors.contactName = "Enter your name.";
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(data.email.trim()))
    errors.email = "Use a complete address like name@company.ca.";
  const phone = data.phone.trim();
  const digits = phone.split(/ext|x/i)[0].replace(/\D/g, "").length;
  if (!phone && data.method === "Phone")
    errors.phone = "Enter a number for your preferred phone contact.";
  if (
    phone &&
    (!/^\+?[\d() .-]+(?:\s*(?:ext\.?|x)\s*\d{1,6})?$/i.test(phone) || digits < 7 || digits > 15)
  )
    errors.phone = "Check the phone number, including the area code.";
  if (!options.includes(data.service)) errors.service = "Choose a service or select Help me choose.";
  if (!data.details.trim()) errors.details = "Describe the project you have in mind.";
  return errors;
}
export function formatBrief(data: Brief) {
  return [
    "Zion Media Canada",
    "Project brief",
    "",
    `Organization — ${data.organization.trim()}`,
    `Contact — ${data.contactName.trim()}`,
    `Business email — ${data.email.trim()}`,
    ...(data.phone.trim() ? [`Phone — ${data.phone.trim()}`] : []),
    ...(data.method ? [`Preferred contact — ${data.method}`] : []),
    `Service — ${data.service}`,
    "",
    "Project details",
    data.details.trim(),
    "",
    "Local draft. This brief has not been sent to Zion Media Canada.",
  ].join("\n");
}
