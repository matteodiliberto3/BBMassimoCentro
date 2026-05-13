"use server";

import {
  validateContactPayload,
  type ContactPayload,
} from "@/services/contact.service";

export type ContactActionState =
  | { ok: true; message: string; data?: ContactPayload }
  | { ok: false; errors: Record<string, string> }
  | { ok: null };

export async function submitContactAction(
  _prev: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const parsed = validateContactPayload(formData);
  if (!parsed.success) {
    const flat: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed.errors)) {
      if (v) flat[k] = v;
    }
    return { ok: false, errors: flat };
  }

  /**
   * Qui si integra l'invio reale (Resend, SMTP, CRM). La validazione è già stata
   * eseguita lato server per evitare payload non attendibili.
   */
  await new Promise((r) => setTimeout(r, 400));

  return {
    ok: true,
    message:
      "Richiesta registrata. Ti risponderemo al più presto per confermare disponibilità e tariffe.",
    data: parsed.data,
  };
}
