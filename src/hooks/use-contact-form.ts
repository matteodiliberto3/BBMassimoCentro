"use client";

import { useCallback, useState } from "react";
import {
  validateContactPayload,
  type ContactFormState,
} from "@/services/contact.service";

const initialState: ContactFormState = { ok: null };

const successMessage =
  "Richiesta registrata. Ti risponderemo al più presto per confermare disponibilità e tariffe.";

export function useContactForm() {
  const [state, setState] = useState<ContactFormState>(initialState);
  const [pending, setPending] = useState(false);

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const parsed = validateContactPayload(formData);

      if (!parsed.success) {
        const flat: Record<string, string> = {};
        for (const [k, v] of Object.entries(parsed.errors)) {
          if (v) flat[k] = v;
        }
        setState({ ok: false, errors: flat });
        return;
      }

      setPending(true);
      try {
        await new Promise((r) => setTimeout(r, 400));
        setState({
          ok: true,
          message: successMessage,
          data: parsed.data,
        });
      } finally {
        setPending(false);
      }
    },
    [],
  );

  return { state, pending, handleSubmit };
}
