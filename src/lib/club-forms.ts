// Payloads the site's forms send to the Life Mama backend (Convex, `lifeMamaClub` functions)
// through the server actions in `src/app/actions.ts`. Safe to import from client components.

export type PartnerApplicationInput = {
  brandName: string;
  websiteOrInstagram: string;
  segment: string;
  cityState: string;
  contactName: string;
  contactRole: string;
  email: string;
  whatsapp: string;
  collaborationTypes: string[];
  goal: string;
  offer?: string;
  period?: string;
  resources?: string;
  heardFrom?: string;
  privacyConsent: boolean;
  marketingOptIn: boolean;
  /** Hidden field people never see. Bots that fill it are answered as if it worked. */
  trap?: string;
};

export type MembershipApplicationInput = {
  name: string;
  email: string;
  whatsapp: string;
  cityState: string;
  profession: string;
  currentMoment: string;
  dimensions: string[];
  interest: string;
  contribution?: string;
  heardFrom?: string;
  privacyConsent: boolean;
  marketingOptIn: boolean;
  trap?: string;
};

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "failed" }
  | { ok: false; reason: "invalid"; field: string | null; message: string };

/**
 * HTML `pattern` for WhatsApp fields, matching the backend's phone check: "(11) 90000-0000",
 * "+55 11 90000-0000" or digits only.
 */
export const PHONE_PATTERN = String.raw`\+?\(?[0-9][0-9 \(\)\-]{5,}`;
export const PHONE_TITLE = "Informe um telefone com DDD, por exemplo (11) 90000-0000.";

/** Name of the hidden anti-spam field in both forms. */
export const TRAP_FIELD = "site_confirmacao";

/** Trimmed text of a form field, or undefined when it is empty. */
export function optionalText(data: FormData, name: string) {
  const value = String(data.get(name) ?? "").trim();
  return value || undefined;
}
export function text(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim();
}
