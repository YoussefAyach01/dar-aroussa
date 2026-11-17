"use client";

import { useMemo, useState, type FormEvent } from "react";
import { occasions, pieces, WHATSAPP, type Occasion } from "@/lib/content";
import { estimate, mad, validateRequest, type Request } from "@/lib/booking";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "demo" }
  | { kind: "error"; message: string };

const field =
  "mt-2 w-full border-b-2 border-brume/40 bg-transparent py-2 text-lg text-ivoire placeholder:text-brume focus:border-or-clair focus:outline-none";
const label = "block text-xs tracking-[0.25em] text-or-clair uppercase";

/** Fabric swatch used until a real product photo exists. */
function Swatch({
  from,
  to,
  name,
}: {
  from: string;
  to: string;
  name: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Teinte ${name}`}
      className="relative aspect-[3/4] w-full overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${from}, ${to})` }}
    >
      <svg
        viewBox="0 0 80 80"
        className="absolute inset-0 h-full w-full opacity-25"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id={`z-${name}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M10 1 L13 7 L19 10 L13 13 L10 19 L7 13 L1 10 L7 7 Z"
              fill="none"
              stroke="#f7f0e3"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="80" height="80" fill={`url(#z-${name})`} />
      </svg>
    </div>
  );
}

export function Rental() {
  const [filter, setFilter] = useState<Occasion | "all">("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Partial<Record<keyof Request, string>>>(
    {},
  );

  const shown = useMemo(
    () => pieces.filter((p) => filter === "all" || p.occasion === filter),
    [filter],
  );
  const total = estimate(selected);

  function toggle(id: string) {
    setSelected((s) =>
      s.includes(id)
        ? s.filter((x) => x !== id)
        : s.length < 6
          ? [...s, id]
          : s,
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = {
      ...Object.fromEntries(new FormData(e.currentTarget)),
      items: selected,
    };
    const checked = validateRequest(data);
    if (!checked.ok) {
      setErrors(checked.errors);
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as {
        status?: string;
        error?: string;
        fields?: typeof errors;
      };
      if (res.ok && json.status === "sent") setStatus({ kind: "sent" });
      else if (res.ok && json.status === "demo") setStatus({ kind: "demo" });
      else {
        if (json.fields) setErrors(json.fields);
        setStatus({
          kind: "error",
          message: json.error ?? "Une erreur est survenue. Réessayez.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "Connexion impossible. Vérifiez votre réseau et réessayez.",
      });
    }
  }

  const err = (k: keyof Request) =>
    errors[k] ? (
      <span id={`err-${k}`} className="mt-1 block text-sm text-[#ffb4a8]">
        {errors[k]}
      </span>
    ) : null;
  const aria = (k: keyof Request) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `err-${k}` : undefined,
  });

  const waText = encodeURIComponent(
    `Bonjour Dar Aroussa, je souhaite louer : ${
      selected
        .map((id) => pieces.find((p) => p.id === id))
        .filter(Boolean)
        .map((p) => `${p!.kind} ${p!.name}`)
        .join(", ") || "une tenue"
    }.`,
  );

  return (
    <>
      <section
        id="collection"
        aria-labelledby="titre-collection"
        className="bg-ivoire px-5 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="titre-collection"
            className="max-w-2xl font-display text-4xl text-emeraude md:text-6xl"
          >
            La collection
          </h2>
          <p className="mt-4 max-w-xl text-lg text-encre/80">
            Touchez une pièce pour l’ajouter à votre sélection. Le tarif couvre
            une location de 3 jours.
          </p>

          <div
            role="group"
            aria-label="Filtrer par occasion"
            className="mt-10 flex flex-wrap gap-2"
          >
            {occasions.map((o) => (
              <button
                key={o.id}
                type="button"
                aria-pressed={filter === o.id}
                onClick={() => setFilter(o.id)}
                className={`border px-4 py-2 text-sm tracking-wide transition-colors ${
                  filter === o.id
                    ? "border-emeraude bg-emeraude text-ivoire"
                    : "border-emeraude/40 text-emeraude hover:bg-emeraude/10"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>

          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => {
              const on = selected.includes(p.id);
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(p.id)}
                    className={`group block w-full text-left outline-offset-4 ${on ? "ring-2 ring-or ring-offset-4 ring-offset-ivoire" : ""}`}
                  >
                    {p.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.photo}
                        alt={`${p.kind} ${p.name}`}
                        className="aspect-[3/4] w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <Swatch from={p.from} to={p.to} name={p.id} />
                    )}
                    <span className="mt-4 flex items-baseline justify-between gap-4">
                      <span className="font-display text-2xl text-emeraude">
                        {p.kind} {p.name}
                      </span>
                      <span className="shrink-0 text-sm font-medium">
                        {mad(p.price)}
                      </span>
                    </span>
                    <span className="mt-1 block text-encre/75">{p.note}</span>
                    <span className="mt-3 inline-block text-xs tracking-[0.25em] text-or uppercase">
                      {on ? "Dans ma sélection ✓" : "Ajouter à ma sélection"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-sm text-encre/65">
            Photos d’illustration générées par IA, pas les pièces réelles.
            Tarifs indicatifs, à confirmer avec l’atelier.
          </p>
        </div>
      </section>

      <section
        id="demande"
        aria-labelledby="titre-demande"
        className="bg-nuit px-5 py-24 text-ivoire"
      >
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_20rem]">
          <div>
            <h2
              id="titre-demande"
              className="font-display text-4xl md:text-6xl"
            >
              Réservez vos pièces
            </h2>

            {status.kind === "sent" ? (
              <p role="status" className="mt-10 font-display text-3xl">
                Merci. L’atelier vous répond sous 48 heures pour fixer
                l’essayage.
              </p>
            ) : status.kind === "demo" ? (
              <p role="status" className="mt-10 font-display text-2xl">
                Votre demande est valide, mais ce site est une démonstration :
                elle n’a pas été envoyée.
              </p>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="mt-10 grid gap-6 sm:grid-cols-2"
              >
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label htmlFor="website">Ne pas remplir</label>
                  <input
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                <div>
                  <label htmlFor="name" className={label}>
                    Nom
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    className={field}
                    {...aria("name")}
                  />
                  {err("name")}
                </div>
                <div>
                  <label htmlFor="contact" className={label}>
                    WhatsApp ou e-mail
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    autoComplete="tel"
                    className={field}
                    {...aria("contact")}
                  />
                  {err("contact")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="eventDate" className={label}>
                    Date de l’événement
                  </label>
                  <input
                    id="eventDate"
                    name="eventDate"
                    type="date"
                    className={`${field} [color-scheme:dark]`}
                    {...aria("eventDate")}
                  />
                  {err("eventDate")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={label}>
                    Précisions (taille, couleurs, lieu)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    className={field}
                    {...aria("message")}
                  />
                  {err("message")}
                </div>
                {errors.items && (
                  <p
                    id="err-items"
                    role="alert"
                    className="text-[#ffb4a8] sm:col-span-2"
                  >
                    {errors.items} Retournez à la collection pour ajouter une
                    pièce.
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status.kind === "sending"}
                    className="bg-or px-8 py-4 text-sm font-medium tracking-[0.2em] text-encre uppercase transition-colors hover:bg-or-clair disabled:opacity-60"
                  >
                    {status.kind === "sending"
                      ? "Envoi en cours"
                      : "Envoyer ma demande"}
                  </button>
                  {WHATSAPP && (
                    <a
                      href={`https://wa.me/${WHATSAPP}?text=${waText}`}
                      className="border border-or-clair px-8 py-4 text-sm tracking-[0.2em] text-or-clair uppercase transition-colors hover:bg-or-clair hover:text-encre"
                    >
                      Écrire sur WhatsApp
                    </a>
                  )}
                </div>
                {status.kind === "error" && (
                  <p role="alert" className="text-[#ffb4a8] sm:col-span-2">
                    {status.message}
                  </p>
                )}
              </form>
            )}
          </div>

          <aside
            aria-live="polite"
            className="h-fit border border-or/40 bg-emeraude p-6"
          >
            <p className="text-xs tracking-[0.25em] text-or-clair uppercase">
              Ma sélection
            </p>
            {selected.length === 0 ? (
              <p className="mt-4 text-brume">
                Aucune pièce pour l’instant. Choisissez dans la collection.
              </p>
            ) : (
              <>
                <ul className="mt-4 space-y-3">
                  {selected.map((id) => {
                    const p = pieces.find((x) => x.id === id);
                    if (!p) return null;
                    return (
                      <li
                        key={id}
                        className="flex items-start justify-between gap-3"
                      >
                        <span>
                          {p.kind} {p.name}
                          <span className="block text-sm text-brume">
                            {mad(p.price)}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => toggle(id)}
                          className="text-sm text-or-clair underline underline-offset-4"
                          aria-label={`Retirer ${p.kind} ${p.name}`}
                        >
                          Retirer
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-6 border-t border-or/40 pt-4 font-display text-4xl">
                  {mad(total)}
                </p>
                <p className="mt-2 text-sm text-brume">
                  Estimation. Caution confirmée par l’atelier.
                </p>
              </>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
