export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
};

export type ContactFormState =
  | { ok: true; message: string; data?: ContactPayload }
  | { ok: false; errors: Record<string, string> }
  | { ok: null };

export type ContactValidationSuccess = { success: true; data: ContactPayload };

export type ContactValidationFailure = {
  success: false;
  errors: Partial<Record<keyof ContactPayload | "form", string>>;
};

export type ContactValidationResult =
  | ContactValidationSuccess
  | ContactValidationFailure;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function pickString(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export function validateContactPayload(
  formData: FormData,
): ContactValidationResult {
  const name = pickString(formData, "name");
  const email = pickString(formData, "email");
  const phone = pickString(formData, "phone");
  const checkIn = pickString(formData, "checkIn");
  const checkOut = pickString(formData, "checkOut");
  const guests = pickString(formData, "guests");
  const message = pickString(formData, "message");

  const errors: ContactValidationFailure["errors"] = {};

  if (name.length < 2) errors.name = "Inserisci il nome (almeno 2 caratteri).";
  if (!emailRe.test(email)) errors.email = "Inserisci un indirizzo email valido.";
  if (checkIn.length === 0) errors.checkIn = "Seleziona la data di arrivo.";
  if (checkOut.length === 0) errors.checkOut = "Seleziona la data di partenza.";

  if (checkIn && checkOut && checkIn > checkOut) {
    errors.checkOut = "La partenza deve essere dopo l'arrivo.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: { name, email, phone, checkIn, checkOut, guests, message },
  };
}

export function buildBookingMailto(
  to: string,
  data: ContactPayload,
): string {
  const subject = encodeURIComponent(
    `Richiesta prenotazione — ${data.checkIn} → ${data.checkOut}`,
  );
  const body = encodeURIComponent(
    [
      `Nome: ${data.name}`,
      `Email: ${data.email}`,
      `Telefono: ${data.phone || "—"}`,
      `Ospiti: ${data.guests || "—"}`,
      `Arrivo: ${data.checkIn}`,
      `Partenza: ${data.checkOut}`,
      "",
      data.message || "Messaggio:",
    ].join("\n"),
  );
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
