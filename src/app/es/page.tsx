import type { Metadata } from "next";
import { Home } from "@/components/home";
import { Shell } from "@/components/shell";
import { pageMetadata } from "@/content/seo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name}: desarrollador de software en Mendoza, busca pasantía` },
  ...pageMetadata({
    lang: "es",
    title: `${site.name}: desarrollador de software en Mendoza`,
    description:
      "Estudiante de Sistemas de Información en la Universidad Champagnat. Casos de estudio de cinco proyectos web, tres online, con su código y 218 tests automatizados.",
    en: "/",
    es: "/es/",
  }),
};

export default function Page() {
  return (
    <Shell lang="es" altHref="/">
      <Home lang="es" />
    </Shell>
  );
}
