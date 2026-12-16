import { Breadcrumbs, JsonLd } from "./ui";
import { breadcrumbLd } from "@/lib/seo";

export function Legal({ title, path, updated, children }: { title: string; path: string; updated: string; children: React.ReactNode }) {
  const crumbs = [{ name: "Home", path: "/" }, { name: title, path }];
  return (
    <section className="py-10 lg:py-14">
      <div className="container-x max-w-3xl">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow mt-8">Legal</p>
        <h1 className="mt-4 text-4xl font-medium sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted">Last updated {updated}</p>
        <div className="prose-aurum mt-10 leading-relaxed text-ink/90">{children}</div>
      </div>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </section>
  );
}
