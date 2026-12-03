import { SOCIAL_CARD } from "@/lib/content";
import type { Metadata } from "next";
import Link from "next/link";
import { InstallActions } from "@/components/InstallActions";
import { ArticleJsonLd } from "@/components/JsonLd";

const setup = {
  en: {
    title: "How to install and configure Codex Sift for Codex CLI",
    description: "Set up the open-source Codex CLI model router, verify authentication, and inspect why a request was routed to a model.",
    requirements: "Install Node.js 20+ and the Codex CLI. Sign in to Codex and have a TypeSafe API key ready for live classification.",
    steps: "Run setup, choose the models for flash, craft and forge, and enter your TypeSafe key when prompted. Then verify your environment and open a routed session.",
    verify: "Try a small request, such as asking Codex to explain a function. In another terminal, run the command below to inspect the most recent routing decision.",
    alternative: "To manually select a model in a native Codex session, use /model.",
    usage: "How to check and reduce Codex CLI token usage",
    benchmark: "Review the benchmark and raw results",
  },
  es: {
    title: "Cómo instalar y configurar Codex Sift en Codex CLI",
    description: "Configurá el router de modelos de código abierto para Codex CLI, verificá la autenticación y consultá por qué se eligió un modelo.",
    requirements: "Instalá Node.js 20+ y Codex CLI. Iniciá sesión en Codex y tené a mano una clave de API de TypeSafe para la clasificación en vivo.",
    steps: "Ejecutá la configuración, elegí los modelos para flash, craft y forge e ingresá tu clave de TypeSafe cuando te la pida. Después verificá el entorno y abrí una sesión con routing.",
    verify: "Probá con un pedido chico, como explicar una función. En otra terminal, ejecutá el comando de abajo para consultar la última decisión de routing.",
    alternative: "Para elegir el modelo manualmente en una sesión nativa de Codex, usá /model.",
    usage: "Cómo ver y reducir el consumo de tokens de Codex CLI",
    benchmark: "Ver la metodología y los resultados del benchmark",
  },
} as const;

type Props = { params: Promise<{ lang: keyof typeof setup }> };
const languages = { en: "/guides/en/setup", es: "/guides/es/setup", "x-default": "/guides/en/setup" };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(setup).map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const { title, description } = setup[lang];
  const url = languages[lang];
  return {
    title, description,
    alternates: { canonical: url, languages },
    openGraph: { images: [SOCIAL_CARD], title, description, url, type: "article", locale: lang === "es" ? "es_AR" : "en_US" },
    twitter: { images: [SOCIAL_CARD], card: "summary_large_image", title, description },
  };
}

export default async function SetupGuide({ params }: Props) {
  const { lang } = await params;
  const guide = setup[lang];
  const spanish = lang === "es";
  const alternate = spanish ? "en" : "es";
  return (
    <main lang={lang} className="mx-auto max-w-3xl px-5 py-12">
      <nav className="flex justify-between">
        <Link href="/">Codex Sift</Link>
        <Link href={languages[alternate]} hrefLang={alternate}>{spanish ? "English" : "Español"}</Link>
      </nav>
      <ArticleJsonLd path={languages[lang]} title={guide.title} description={guide.description} language={lang} />
      <article className="mt-12 space-y-8">
        <h1 className="text-4xl font-semibold tracking-tight">{guide.title}</h1>
        <section>
          <h2 className="mb-2 text-2xl font-semibold">{spanish ? "Requisitos" : "Requirements"}</h2>
          <p>{guide.requirements}</p>
        </section>
        <section>
          <h2 className="mb-2 text-2xl font-semibold">{spanish ? "Instalación y primer uso" : "Installation and first run"}</h2>
          <p>{guide.steps}</p>
          <InstallActions page={`setup-${lang}`} spanish={spanish} />
          <pre className="overflow-x-auto rounded-xl border border-line bg-wash p-4"><code>{"npx codex-sift doctor\nnpx codex-sift"}</code></pre>
        </section>
        <section>
          <h2 className="mb-2 text-2xl font-semibold">{spanish ? "Verificá qué modelo se eligió" : "Verify which model was selected"}</h2>
          <p className="mb-4">{guide.verify}</p>
          <pre className="overflow-x-auto rounded-xl border border-line bg-wash p-4"><code>npx codex-sift explain</code></pre>
          <p className="mt-4">{guide.alternative}</p>
        </section>
        <div className="flex flex-col gap-3">
          <Link className="underline" href={`/guides/${lang}`}>{guide.usage}</Link>
          <Link className="underline" href="/benchmark">{guide.benchmark}</Link>
        </div>
      </article>
    </main>
  );
}
