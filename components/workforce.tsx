import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { checkByKey } from "@/lib/checks";
import { solutions, type SolutionKey } from "@/lib/solutions";

/** The office and warehouse illustrations. They animate on their own and hold still when motion is off. */
export function TeamArt({ team, eager = false }: { team: SolutionKey; eager?: boolean }) {
  const { src, width, height, alt } = solutions[team].art;
  return <Image src={src} width={width} height={height} alt={alt} loading={eager ? "eager" : "lazy"} className="h-auto w-full" unoptimized />;
}

export function WorkforceCards() {
  return (
    <div className="workforce-grid">
      {(["white-collar", "blue-collar"] as const).map((team) => {
        const s = solutions[team];
        return (
          <article key={team} className={`workforce-card ${team === "blue-collar" ? "is-navy" : ""}`}>
            <div className="workforce-art"><TeamArt team={team} /></div>
            <div>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
              <ul className="check-chips">
                {s.checks.map(({ key }) => {
                  const { icon: Icon, name } = checkByKey[key];
                  return <li key={key}><Icon size={16} aria-hidden />{name}</li>;
                })}
              </ul>
              <Link className="text-link" href={`/solutions/${team}`}>{s.linkText}<ArrowRight size={18} aria-hidden /></Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
