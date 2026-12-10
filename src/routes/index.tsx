import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Layers, Target } from "lucide-react";
import clover from "@/assets/clover_scene.png.asset.json";
import logo from "@/assets/trvo_logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "trvo — Lançamento" },
      { name: "description", content: "Entre no grupo e tenha acesso a direcionamento, estratégia e conteúdo prático para evoluir financeiramente." },
    ],
  }),
  component: Index,
});

// Link do grupo: substitua pelo endereço real.
const GROUP_URL = "#";

function Index() {
  return (
    <main className="flex min-h-screen justify-center bg-cream font-sans text-brand-deep">
      <div className="relative w-full max-w-[1024px] overflow-hidden px-6 pb-10 pt-12 sm:px-[72px]">
        {/* Arco decorativo no canto superior direito: fica atrás do trevo e longe dos textos. */}
        <svg className="pointer-events-none absolute right-0 top-0 h-[200px] w-[300px]" viewBox="0 0 300 200" aria-hidden>
          <path d="M300 92 C 238 88, 188 58, 170 0" stroke="var(--brand)" strokeWidth="2" fill="none" opacity=".7" />
          <path d="M300 148 C 212 142, 142 100, 120 0" stroke="var(--brand)" strokeWidth="2" fill="none" opacity=".45" />
        </svg>

        <div className="relative grid gap-8 md:grid-cols-[1fr_1.15fr] md:gap-0">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo.url} alt="" className="h-16 w-16" />
              <span className="text-5xl font-semibold tracking-tight text-foreground">trvo</span>
            </div>
            <div className="mt-10 inline-flex rounded-full border-[3px] border-lime px-12 py-3 text-2xl font-extrabold tracking-[0.35em] text-foreground">
              LANÇAMENTO
            </div>
            <h1 className="mt-10 text-[42px] leading-[1.15] text-foreground sm:text-5xl">
              O próximo passo para <strong className="font-black text-brand-deep">multiplicar o seu patrimônio</strong> começa aqui.
            </h1>
            <div className="mt-8 h-1 w-36 rounded bg-lime" />
            <p className="mt-10 text-2xl leading-snug text-foreground/85">
              Entre no grupo e tenha acesso a <strong>direcionamento</strong>, <strong>estratégia</strong> e <strong>conteúdo prático</strong> para evoluir financeiramente.
            </p>
          </div>
          <img src={clover.url} alt="Trevo com cidade ao pôr do sol e pilhas de moedas crescendo" className="w-full self-center md:-mr-8 md:mt-28" />
        </div>

        {/* Curva decorativa na faixa livre entre o parágrafo e a lista: não cruza texto nenhum. */}
        <svg className="relative mt-4 h-[76px] w-full" viewBox="0 0 1024 76" aria-hidden>
          <path d="M0 66 C 250 58, 520 34, 1024 4" stroke="var(--brand)" strokeWidth="2" fill="none" opacity=".7" />
        </svg>

        <ul className="relative flex flex-wrap items-center justify-center gap-6 text-2xl text-foreground">
          <li className="flex items-center gap-3"><Target className="h-14 w-14 text-brand-deep" strokeWidth={1.8} />Direcionamento</li>
          <li className="hidden h-16 w-0.5 bg-lime sm:block" aria-hidden />
          <li className="flex items-center gap-3"><BarChart3 className="h-14 w-14 text-brand-deep" strokeWidth={1.8} />Estratégia</li>
          <li className="hidden h-16 w-0.5 bg-lime sm:block" aria-hidden />
          <li className="flex items-center gap-3"><Layers className="h-14 w-14 text-brand-deep" strokeWidth={1.8} /><span className="leading-tight">Conteúdo<br />prático</span></li>
        </ul>

        <a href={GROUP_URL} className="relative mx-auto mt-14 flex max-w-[820px] items-center justify-center gap-4 rounded-full bg-linear-to-b from-lime-soft to-lime px-8 py-10 text-4xl font-black tracking-tight text-brand-deep shadow-[0_20px_40px_-15px_color-mix(in_oklab,var(--brand)_45%,transparent)] transition-transform hover:scale-[1.02] sm:text-6xl">
          ACESSE O GRUPO
          <span className="grid h-16 w-16 place-items-center rounded-full border-[3px] border-brand-deep"><ArrowRight className="h-9 w-9" /></span>
        </a>

        <p className="relative mt-12 flex items-center justify-center gap-6 text-center text-xl font-semibold italic text-foreground">
          <span className="hidden h-0.5 w-14 bg-lime sm:block" />
          Acesse e confira as condições exclusivas de lançamento.
          <span className="hidden h-0.5 w-14 bg-lime sm:block" />
        </p>
      </div>
    </main>
  );
}
