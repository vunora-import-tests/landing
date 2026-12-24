import { createFileRoute } from "@tanstack/react-router";
import Markdown from "react-markdown";
import { Page } from "@/components/site";
import texto from "@/content/privacidad.md?raw";
import { fetchPage, useFields, useVunoraEditScope, loadPage } from "../lib/vunora";

export const Route = createFileRoute("/privacidad")({
  loader: () => loadPage("privacidad", { blocks: ["aa4b3fe137324849"] }),
  head: () => ({
    meta: [
      { title: "Privacidad · Kachingga" },
      { name: "description", content: "Política de privacidad de Kachingga, la app para dividir gastos" },
      { property: "og:title", content: "Privacidad · Kachingga" },
      { property: "og:description", content: "Política de privacidad de Kachingga" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://kachingga.com/privacidad" },
      { property: "og:image", content: "https://kachingga.com/og-kachingga.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://kachingga.com/og-kachingga.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://kachingga.com/privacidad" }],
  }),
  component: Privacidad,
});

function Privacidad() {
  const { data: cmsPage } = fetchPage("privacidad", { loaded: Route.useLoaderData() });
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/privacidad.tsx");
  return (
    <Page>
      <article className="mx-auto max-w-2xl px-5 py-16">
        <div className="legal">
          <Markdown>{f.body_1 ?? texto}</Markdown>
        </div>
      </article>
    </Page>
  );
}
