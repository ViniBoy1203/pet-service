"use client";

import { FormEvent, useState } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

type Errors = Partial<Record<"name" | "phone" | "message", string>>;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  function validate(formData: FormData): Errors {
    const next: Errors = {};
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (name.length < 2) next.name = "Informe seu nome completo.";
    if (phone.replace(/\D/g, "").length < 10) next.phone = "Informe um telefone válido com DDD.";
    if (message.length < 5) next.message = "Conte rapidamente o que seu pet precisa.";

    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const validationErrors = validate(formData);

    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      // Conteúdo provisório: substitua por uma chamada real ao seu backend ou serviço de e-mail.
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink-900">
          Nome completo
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          className="input-field"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <p id="name-error" className="mt-1.5 text-xs font-medium text-primary-600">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink-900">
            Telefone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(00) 00000-0000"
            className="input-field"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs font-medium text-primary-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink-900">
            E-mail (opcional)
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className="input-field" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink-900">
          Como podemos ajudar?
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="input-field resize-none"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs font-medium text-primary-600">
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full">
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Enviando...
          </>
        ) : (
          "Solicitar agendamento"
        )}
      </button>

      {status === "success" && (
        <div role="status" className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          Recebemos sua solicitação! Em breve entraremos em contato.
        </div>
      )}

      {status === "error" && Object.keys(errors).length > 0 && (
        <div role="alert" className="flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-700">
          <AlertCircle className="h-5 w-5" aria-hidden="true" />
          Verifique os campos destacados antes de enviar.
        </div>
      )}
    </form>
  );
}
