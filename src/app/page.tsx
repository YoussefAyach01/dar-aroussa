import { Hero } from "@/components/Hero";
import { Rental } from "@/components/Rental";
import { Thread } from "@/components/Thread";
import { faq } from "@/lib/content";

export default function Home() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20">
        <nav
          aria-label="Principal"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 text-ivoire"
        >
          <a href="#" className="flex items-baseline gap-3">
            <span className="font-display text-2xl">Dar Aroussa</span>
            <span
              className="font-arabic text-xl text-or-clair"
              lang="ar"
              dir="rtl"
            >
              دار العروسة
            </span>
          </a>
          <a
            href="#demande"
            className="text-xs tracking-[0.25em] uppercase underline-offset-8 hover:underline"
          >
            Réserver
          </a>
        </nav>
      </header>

      <main id="contenu">
        <Hero />
        <Rental />

        <section
          aria-labelledby="deroule"
          className="bg-emeraude px-5 py-24 text-ivoire"
        >
          <div className="mx-auto max-w-6xl">
            <h2 id="deroule" className="mb-6 font-display text-4xl md:text-6xl">
              Du choix au grand jour
            </h2>
            <Thread />
          </div>
        </section>

        <section aria-labelledby="faq" className="bg-sable px-5 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq" className="font-display text-3xl text-emeraude">
              Questions fréquentes
            </h2>
            <div className="mt-8 divide-y divide-emeraude/20">
              {faq.map((f) => (
                <details key={f.q} className="py-4">
                  <summary className="cursor-pointer list-none font-display text-xl text-emeraude">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-encre/80">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-nuit px-5 py-10 text-center text-sm text-brume">
        <p className="font-display text-2xl text-ivoire">
          Dar Aroussa{" "}
          <span className="font-arabic text-or-clair" lang="ar" dir="rtl">
            دار العروسة
          </span>
        </p>
        <p className="mt-2">
          Location de caftans, takchitas et tenues de cérémonie
        </p>
      </footer>
    </>
  );
}
