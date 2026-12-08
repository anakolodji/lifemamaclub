"use server";

import { ConvexHttpClient } from "convex/browser";
import { makeFunctionReference } from "convex/server";

import type {
  MembershipApplicationInput,
  PartnerApplicationInput,
  SubmitResult,
} from "@/lib/club-forms";

// Server actions for the site's forms. They forward submissions to the Life Mama backend
// (the Convex deployment shared with the Hub and Manage), where the team reviews them in Manage.
// CONVEX_URL and CLUB_FORMS_KEY are server-only settings; the key must match the deployment's.

type Args<T> = Omit<T, "trap" | "privacyConsent"> & { formKey: string; privacyConsent: true };
type PartnerArgs = Args<PartnerApplicationInput>;
type MembershipArgs = Args<MembershipApplicationInput>;

const NO_CONSENT: SubmitResult = {
  ok: false,
  reason: "invalid",
  field: "privacyConsent",
  message: "É preciso concordar com a Política de Privacidade para enviar.",
};

const submitPartner = makeFunctionReference<"mutation", PartnerArgs, null>(
  "lifeMamaClub:submitPartnerApplication",
);
const submitMembership = makeFunctionReference<"mutation", MembershipArgs, null>(
  "lifeMamaClub:submitMembershipApplication",
);

function backend() {
  const url = process.env.CONVEX_URL?.trim();
  const formKey = process.env.CLUB_FORMS_KEY?.trim();
  if (!url || !formKey) return null;
  return { client: new ConvexHttpClient(url), formKey };
}

const str = (value: unknown) => (typeof value === "string" ? value : "");
const optional = (value: unknown) => str(value).trim() || undefined;
const list = (value: unknown) => (Array.isArray(value) ? value.map(str) : []);

async function send(
  form: string,
  run: (formKey: string, client: ConvexHttpClient) => Promise<null>,
): Promise<SubmitResult> {
  const target = backend();
  if (!target) {
    console.warn(`Set CONVEX_URL and CLUB_FORMS_KEY to receive the ${form} form.`);
    return { ok: false, reason: "not_configured" };
  }
  try {
    await run(target.formKey, target.client);
    return { ok: true };
  } catch (error) {
    const data = (error as { data?: { code?: string; field?: string; message?: string } }).data;
    if (data?.code === "VALIDATION")
      return {
        ok: false,
        reason: "invalid",
        field: data.field ?? null,
        message: data.message ?? "Confira os campos e tente novamente.",
      };
    // Logged without the submission, which holds personal data.
    console.error(`The ${form} form could not be sent`, data?.code ?? (error as Error).message);
    if (data?.code === "FORMS_DISABLED" || data?.code === "FORMS_FORBIDDEN")
      return { ok: false, reason: "not_configured" };
    return { ok: false, reason: "failed" };
  }
}

export async function submitPartnerApplication(
  input: PartnerApplicationInput,
): Promise<SubmitResult> {
  if (str(input?.trap)) return { ok: true };
  if (input.privacyConsent !== true) return NO_CONSENT;
  return send("partner", (formKey, client) =>
    client.mutation(submitPartner, {
      formKey,
      brandName: str(input.brandName),
      websiteOrInstagram: str(input.websiteOrInstagram),
      segment: str(input.segment),
      cityState: str(input.cityState),
      contactName: str(input.contactName),
      contactRole: str(input.contactRole),
      email: str(input.email),
      whatsapp: str(input.whatsapp),
      collaborationTypes: list(input.collaborationTypes),
      goal: str(input.goal),
      offer: optional(input.offer),
      period: optional(input.period),
      resources: optional(input.resources),
      heardFrom: optional(input.heardFrom),
      privacyConsent: true,
      marketingOptIn: input.marketingOptIn === true,
    }),
  );
}

export async function submitMembershipApplication(
  input: MembershipApplicationInput,
): Promise<SubmitResult> {
  if (str(input?.trap)) return { ok: true };
  if (input.privacyConsent !== true) return NO_CONSENT;
  return send("membership", (formKey, client) =>
    client.mutation(submitMembership, {
      formKey,
      name: str(input.name),
      email: str(input.email),
      whatsapp: str(input.whatsapp),
      cityState: str(input.cityState),
      profession: str(input.profession),
      currentMoment: str(input.currentMoment),
      dimensions: list(input.dimensions),
      interest: str(input.interest),
      contribution: optional(input.contribution),
      heardFrom: optional(input.heardFrom),
      privacyConsent: true,
      marketingOptIn: input.marketingOptIn === true,
    }),
  );
}
