import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { BrowserFrame, EntrarButton, Page, PhoneFrame } from "@/components/site";
import grupoL from "@/assets/celu-2-grupo-claro.webp.asset.json";
import grupoD from "@/assets/celu-2-grupo-oscuro.webp.asset.json";
const grupo = { light: grupoL.url, dark: grupoD.url };
import gastoL from "@/assets/celu-5-gasto-claro.webp.asset.json";
import gastoD from "@/assets/celu-5-gasto-oscuro.webp.asset.json";
const gasto = { light: gastoL.url, dark: gastoD.url };
import dividirL from "@/assets/celu-6-dividir-claro.webp.asset.json";
import dividirD from "@/assets/celu-6-dividir-oscuro.webp.asset.json";
const dividir = { light: dividirL.url, dark: dividirD.url };
import grupoCompuL from "@/assets/compu-2-grupo-claro.webp.asset.json";
import grupoCompuD from "@/assets/compu-2-grupo-oscuro.webp.asset.json";
const grupoCompu = { light: grupoCompuL.url, dark: grupoCompuD.url };
import totalesL from "@/assets/compu-4-totales-claro.webp.asset.json";
import totalesD from "@/assets/compu-4-totales-oscuro.webp.asset.json";
const totales = { light: totalesL.url, dark: totalesD.url };
import saldarL from "@/assets/celu-3-saldar-claro.webp.asset.json";
import saldarD from "@/assets/celu-3-saldar-oscuro.webp.asset.json";
import { fetchPage, useFields, useVunoraEditScope, loadPage } from "../lib/vunora";
const saldar = { light: saldarL.url, dark: saldarD.url };

export const Route = createFileRoute("/")({
  loader: () => loadPage("index", { blocks: ["aa4b3fe137324849"] }),
  head: () => ({
    meta: [
      { title: "Kachingga (walk three)" },
      { name: "description", content: "Dividí gastos con tu grupo" },
      { property: "og:title", content: "Kachingga" },
      { property: "og:description", content: "Dividí gastos con tu grupo" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kachingga.com/" },
      { property: "og:image", content: "https://kachingga.com/og-kachingga.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://kachingga.com/og-kachingga.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://kachingga.com/" }],
  }),
  component: Index,
});

function Feature({ n, title, children, image, reverse }: { n: string; title: string; children: ReactNode; image?: ReactNode; reverse?: boolean }) {
  return (
    <section className={`border-t border-border ${reverse ? "bg-secondary/60" : ""}`}>
      <div className={`mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:flex-row md:items-center md:gap-16 md:py-24 ${reverse ? "md:flex-row-reverse" : ""}`}>
        <div className="md:w-1/2">
          <span className="font-display text-sm font-bold tracking-widest text-accent">{n}</span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-primary sm:text-4xl">{title}</h2>
          <div className="mt-4 space-y-3 text-lg leading-relaxed text-muted-foreground">{children}</div>
        </div>
        {image && <div className="md:w-1/2">{image}</div>}
      </div>
    </section>
  );
}

function Index() {
  const { data: cmsPage } = fetchPage("index", { loaded: Route.useLoaderData() });
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/index.tsx");
  return (
    <Page>
      <section className="relative overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-peach" aria-hidden />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16 md:flex-row md:items-center md:py-24">
          <div className="md:w-1/2">
            <p className="font-display font-bold text-accent">{f.para_1 ?? 'Cuentas claras. Amistades intactas.'}</p>
            <h1 className="mt-3 font-display text-5xl font-extrabold leading-[1.05] text-primary sm:text-6xl">
              {f.heading_1 ?? 'Dividí gastos con tu grupo'}
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              {f.para_2 ?? 'Cargá lo que gastó cada uno, mirá quién le debe a quién y saldá con un alias. En el celu o en la compu.'}
            </p>
            <EntrarButton className="mt-8 px-8 py-3.5 text-lg" />
          </div>
          <div className="md:w-3/5">
            <div className="md:hidden">
              <PhoneFrame src={grupo} alt={f.phoneframe_alt_1 ?? 'Pantalla de un grupo en Kachingga'} />
            </div>
            <div className="hidden md:block">
              <BrowserFrame src={grupoCompu} alt={f.browserframe_alt_1 ?? 'Pantalla de un grupo en Kachingga'} />
            </div>
          </div>
        </div>
      </section>

      <Feature n={f.feature_n_1 ?? '01'} title={f.feature_title_1 ?? 'Cargá los gastos'} reverse image={<PhoneFrame src={gasto} alt={f.phoneframe_alt_2 ?? 'Cargar un gasto'} />}>
        <p>{f.para_3 ?? 'Anotá quién pagó y en qué moneda: pesos, dólares y otras, con el dólar blue o el oficial.'}</p>
        <p>{f.para_4 ?? 'La categoría se sugiere sola.'}</p>
      </Feature>
      <Feature n={f.feature_n_2 ?? '02'} title={f.feature_title_2 ?? 'Dividí como quieras'} image={<PhoneFrame src={dividir} alt={f.phoneframe_alt_3 ?? 'Dividir un gasto'} />}>
        <p>{f.para_5 ?? 'En partes iguales, por monto o por porcentaje.'}</p>
      </Feature>
      <Feature n={f.feature_n_3 ?? '03'} title={f.feature_title_3 ?? 'Mirá los saldos'} reverse image={<PhoneFrame src={grupo} alt={f.phoneframe_alt_4 ?? 'Saldos del grupo'} />}>
        <p>{f.para_6 ?? 'Quién le debe a quién, separado por moneda.'}</p>
        <p>{f.para_7 ?? 'Y la menor cantidad de transferencias para quedar a mano.'}</p>
      </Feature>
      <Feature n={f.feature_n_4 ?? '04'} title={f.feature_title_4 ?? 'Saldá con el alias'} image={<PhoneFrame src={saldar} alt={f.phoneframe_alt_5 ?? 'Saldar una deuda'} />}>
        <p>{f.para_8 ?? 'Copiás el alias y el monto, transferís desde tu banco o Mercado Pago y lo marcás como pagado.'}</p>
        <p>{f.para_9 ?? 'Sin comisiones: la plata no pasa por la app.'}</p>
      </Feature>
      <Feature n={f.feature_n_5 ?? '05'} title={f.feature_title_5 ?? 'Totales y export'} reverse image={<BrowserFrame src={totales} alt={f.browserframe_alt_2 ?? 'Totales por categoría y por mes'} />}>
        <p>{f.para_10 ?? 'Cuánto gastaron por categoría o por mes, y exportá todo a CSV o JSON.'}</p>
      </Feature>
    </Page>
  );
}
