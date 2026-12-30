import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CheckCard } from "@/components/check-card";
import { CheckTile } from "@/components/iso-tile";
import { Mismatch } from "@/components/mismatch";
import { Banner, CallToAction, Questions, Section, SplitSection, Steps } from "@/components/page-parts";
import { StructuredData } from "@/components/structured-data";
import { postBySlug } from "@/content/posts";
import { checkPages } from "@/lib/check-pages";
import { checkPath, checks } from "@/lib/checks";
import { pageMetadata } from "@/lib/pages";

export const generateStaticParams = () => checks.map(({ slug }) => ({ slug }));

const findCheck = async (params: PageProps<"/checks/[slug]">["params"]) => {
  const { slug } = await params;
  return checks.find((c) => c.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/checks/[slug]">): Promise<Metadata> {
  return pageMetadata(checkPath((await findCheck(params)).key));
}

export default async function CheckPage({ params }: PageProps<"/checks/[slug]">) {
  const check = await findCheck(params);
  const page = checkPages[check.key];
  const guide = postBySlug(page.guide);
  const trail = [{ name: "Checks", href: "/checks" }, { name: check.name }];
  return (
    <>
      <StructuredData path={checkPath(check.key)} trail={trail} />
      <Banner trail={trail} title={page.title} lead={page.lead} artClass="w-full max-w-[480px] justify-self-center"><CheckTile check={check.key} /></Banner>
      <Section title="How it works"><Steps items={page.steps} /></Section>
      <Mismatch tinted check={check.key} sample={page.sample} />
      <SplitSection
        title="Good to know"
        text={guide && <Link className="text-link text-base text-brand-dark" href={`/blog/${guide.slug}`}>Read: {guide.title}<ArrowRight size={18} aria-hidden /></Link>}
      >
        <Questions items={page.questions} />
      </SplitSection>
      <Section tinted title="Often checked together">
        <div className="check-list pb-0">{page.related.map((key) => <CheckCard key={key} check={key} heading="h3" />)}</div>
      </Section>
      <CallToAction />
    </>
  );
}
