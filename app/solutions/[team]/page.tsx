import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Banner, CallToAction, Questions, Section, SplitSection, Steps } from "@/components/page-parts";
import { StructuredData } from "@/components/structured-data";
import { TeamArt } from "@/components/workforce";
import { checkByKey, checkColor, checkPath } from "@/lib/checks";
import { pageMetadata } from "@/lib/pages";
import { solutions, type SolutionKey } from "@/lib/solutions";

export const generateStaticParams = () => Object.keys(solutions).map((team) => ({ team }));

const findTeam = async (params: PageProps<"/solutions/[team]">["params"]) => {
  const { team } = await params;
  return Object.hasOwn(solutions, team) ? (team as SolutionKey) : notFound();
};

export async function generateMetadata({ params }: PageProps<"/solutions/[team]">): Promise<Metadata> {
  return pageMetadata(`/solutions/${await findTeam(params)}`);
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[team]">) {
  const team = await findTeam(params);
  const solution = solutions[team];
  const trail = [{ name: "Solutions" }, { name: solution.name }];
  return (
    <>
      <StructuredData path={`/solutions/${team}`} trail={trail} />
      <Banner trail={trail} title={solution.heading} lead={solution.lead} navy={team === "blue-collar"}><TeamArt team={team} eager /></Banner>
      <SplitSection
        title="Where most teams start"
        text={
          <>
            <p>A suggested list. Add or remove any of the eight checks for each lot.</p>
            <Link className="text-link mt-4 text-base text-brand-dark" href="/blog/white-collar-vs-blue-collar-background-checks">How to choose checks by role<ArrowRight size={18} aria-hidden /></Link>
          </>
        }
      >
        <ul className="check-rows">
          {solution.checks.map(({ key, why }) => {
            const { icon: Icon, name } = checkByKey[key];
            return <li key={key}><span className="icon-tile" style={checkColor(key)}><Icon size={21} aria-hidden /></span><b><Link href={checkPath(key)}>{name}</Link></b><span>{why}</span></li>;
          })}
        </ul>
      </SplitSection>
      <Section tinted title="Roles this fits">
        <div className="role-grid">{solution.roles.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
      </Section>
      <Section title="How it runs"><Steps items={solution.steps} /></Section>
      <SplitSection tinted title="Questions teams ask"><Questions items={solution.questions} /></SplitSection>
      <CallToAction />
    </>
  );
}
