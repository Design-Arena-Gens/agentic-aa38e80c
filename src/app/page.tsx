import Link from "next/link";
import AnimatedGreeting from "@/components/AnimatedGreeting";

const highlights = [
  {
    title: "Creative Sparks",
    description:
      "Daily inspiration curated in French and English to keep your imagination vibrant.",
    icon: "✨",
  },
  {
    title: "Global Community",
    description:
      "Join a warm circle of creators, learners, and dreamers who all begin with a friendly salut.",
    icon: "🌍",
  },
  {
    title: "Guided Playlists",
    description:
      "Audio journeys blending language learning, ambient focus, and positive rituals.",
    icon: "🎧",
  },
];

const timeline = [
  {
    label: "Morning Boost",
    detail:
      "Set intentions with mindful prompts, stretch routines, and a curated soundtrack.",
  },
  {
    label: "Midday Connection",
    detail:
      "Drop into the community lounge for co-working, story swaps, or a quick language duel.",
  },
  {
    label: "Evening Wind-down",
    detail:
      "Reflect with gratitude cues, ambient playlists, and a journal spotlight from the community.",
  },
];

const resources = [
  {
    title: "Language Toolkit",
    description:
      "Bite-sized lessons that pair French expressions with cultural context and audio clips.",
    href: "https://salut.guide/kit",
  },
  {
    title: "Creator Playbook",
    description:
      "Weekly rituals for balancing craft, wellbeing, and connection — designed for indie minds.",
    href: "https://salut.guide/playbook",
  },
  {
    title: "Community Covenants",
    description:
      "Shared values that keep Salut warm, inclusive, and creatively daring for everyone.",
    href: "https://salut.guide/community",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(110,231,183,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(59,130,246,0.18),_transparent_50%)]" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-20 px-6 py-16 sm:px-10">
        <section className="flex flex-col gap-8 rounded-3xl bg-white/5 px-6 py-12 shadow-xl shadow-blue-500/10 backdrop-blur-md sm:px-12 sm:py-16">
          <AnimatedGreeting />
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            Une bulle créative pour dire{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
              salut
            </span>{" "}
            au monde, à la curiosité, et à soi-même.
          </h1>
          <p className="max-w-2xl text-lg text-slate-200/80 sm:text-xl">
            Salut est un cocon numérique pour les esprits créatifs qui aiment le
            français, les rencontres et l&apos;exploration. On t&apos;a préparé
            un parcours doux, rythmé, et chaleureux pour nourrir ton énergie.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="https://salut.guide/rejoindre"
              className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-base font-semibold text-emerald-950 transition hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
            >
              Rejoindre la communauté
            </Link>
            <Link
              href="https://salut.guide/explorer"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 text-base font-semibold text-white transition hover:border-emerald-300/70 hover:text-emerald-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explorer un aperçu
            </Link>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-cyan-500/5 transition hover:-translate-y-1 hover:border-emerald-200/60 hover:shadow-emerald-400/10"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-400/20 text-2xl">
                {item.icon}
              </div>
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200/75">
                {item.description}
              </p>
            </article>
          ))}
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 px-6 py-12 shadow-xl shadow-cyan-500/10 backdrop-blur md:px-12">
          <header className="mb-8 flex flex-col gap-2">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200/80">
              Rituels quotidiens
            </span>
            <h2 className="text-3xl font-semibold text-white">
              Un rythme doux pour rester inspiré·e
            </h2>
            <p className="max-w-2xl text-slate-200/70">
              Conçu pour t&apos;accompagner dans la journée avec des
              micro-expériences équilibrées entre action, partage et repos.
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-3">
            {timeline.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-5"
              >
                <h3 className="text-lg font-semibold text-emerald-200">
                  {item.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <article className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-950 p-8 shadow-lg shadow-emerald-500/10 backdrop-blur">
            <h2 className="text-3xl font-semibold text-white">
              Reste en lien avec l&apos;équipe Salut
            </h2>
            <p className="text-base text-slate-200/80">
              Partage un mot, une idée, une collaboration rêvée ou simplement un
              bonjour. On répond rapidement, avec la même chaleur que celle que
              l&apos;on met dans nos programmes.
            </p>
            <Link
              href="mailto:bonjour@salut.guide"
              className="inline-flex items-center justify-center rounded-full border border-emerald-400/60 px-6 py-3 text-base font-semibold text-emerald-200 transition hover:border-emerald-200 hover:text-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200"
            >
              Écrire à l&apos;équipe
            </Link>
            <div className="rounded-2xl border border-white/5 bg-slate-950/60 p-6 text-sm text-slate-200/70">
              <p>
                Tu veux recevoir notre lettre créative &quot;Coucou&quot; ?
                Abonne-toi et reçois des inspirations exclusives chaque
                vendredi.
              </p>
              <form
                className="mt-4 flex flex-col gap-3 sm:flex-row"
                action="https://salut.guide/api/newsletter"
                method="post"
              >
                <label className="sr-only" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="ton@email.com"
                  className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/60"
                />
                <button
                  type="submit"
                  className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                >
                  S&apos;inscrire
                </button>
              </form>
            </div>
          </article>
          <aside className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-sky-500/10 backdrop-blur">
            <h3 className="text-xl font-semibold text-white">
              Cartes ressources
            </h3>
            <p className="text-sm text-slate-200/75">
              Découvre nos essentiels préférés pour rester en mouvement, apprendre,
              et célébrer chaque micro-victoire.
            </p>
            <ul className="space-y-4">
              {resources.map((resource) => (
                <li key={resource.title} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <h4 className="text-base font-semibold text-emerald-200">
                    {resource.title}
                  </h4>
                  <p className="mt-2 text-xs text-slate-200/70">
                    {resource.description}
                  </p>
                  <Link
                    href={resource.href}
                    className="mt-3 inline-flex items-center text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                  >
                    Ouvrir la ressource →
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <footer className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 px-6 py-6 text-sm text-slate-200/70 shadow-lg shadow-emerald-500/5 sm:flex-row">
          <span>© {new Date().getFullYear()} Salut — Cultive la joie créative.</span>
          <div className="flex items-center gap-3">
            <Link href="https://salut.guide/mentions" className="hover:text-white">
              Mentions légales
            </Link>
            <span className="text-white/30">•</span>
            <Link href="https://salut.guide/presse" className="hover:text-white">
              Dossier presse
            </Link>
            <span className="text-white/30">•</span>
            <Link href="https://salut.guide/rss" className="hover:text-white">
              Flux RSS
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
