import { createFileRoute } from "@tanstack/react-router";
import Markdown from "react-markdown";
import { Page } from "@/components/site";
import texto from "@/content/seguridad.md?raw";
import { fetchPage, useFields, useVunoraEditScope, loadPage } from "../lib/vunora";

export const Route = createFileRoute("/seguridad")({
  loader: () => loadPage("seguridad", { blocks: ["aa4b3fe137324849"] }),
  head: () => ({
    meta: [
      { title: "Seguridad · Kachingga" },
      { name: "description", content: "Cómo avisar una vulnerabilidad en Kachingga" },
      { property: "og:title", content: "Seguridad · Kachingga" },
      { property: "og:description", content: "Cómo avisar una vulnerabilidad en Kachingga" },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://kachingga.com/seguridad" },
      { property: "og:image", content: "https://kachingga.com/og-kachingga.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://kachingga.com/og-kachingga.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://kachingga.com/seguridad" }],
  }),
  component: Seguridad,
});

function Seguridad() {
  const { data: cmsPage } = fetchPage("seguridad", { loaded: Route.useLoaderData() });
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/seguridad.tsx");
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
