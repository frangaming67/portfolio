import type { Metadata } from "next";
import { Home } from "@/components/home";
import { Shell } from "@/components/shell";
import { pageMetadata } from "@/content/seo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name}: software developer in Mendoza, open to internships` },
  ...pageMetadata({
    lang: "en",
    title: `${site.name}: software developer in Mendoza`,
    description:
      "Information Systems student at Universidad Champagnat. Case studies of five web projects, three live online, with their code and 218 automated tests.",
    en: "/",
    es: "/es/",
  }),
};

export default function Page() {
  return (
    <Shell lang="en" altHref="/es/">
      <Home lang="en" />
    </Shell>
  );
}
