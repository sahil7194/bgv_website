import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FlowLines } from "@/components/flow-lines";
import { CheckMap } from "@/components/home/check-map";
import { Hero } from "@/components/home/hero";
import { Platform } from "@/components/home/platform";
import { Privacy } from "@/components/home/privacy";
import { Mismatch } from "@/components/mismatch";
import { CallToAction, noBreak, Section } from "@/components/page-parts";
import { PostCard } from "@/components/post-card";
import { StructuredData } from "@/components/structured-data";
import { WorkforceCards } from "@/components/workforce";
import { posts } from "@/content/posts";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <>
      <StructuredData path="/" />
      <Hero />
      <section className="workforce" id="workforce">
        <div className="wrap">
          <div className="section-head">
            <h2>{noBreak("One platform for white-collar and blue-collar hiring")}</h2>
            <p>An analyst and a delivery partner need different checks. Set a list for each, and follow both in one place.</p>
          </div>
          <WorkforceCards />
        </div>
      </section>
      <Platform />
      <CheckMap />
      <Mismatch />
      <Privacy />
      <Section tinted title="Guides for hiring teams" text={<Link className="text-link mt-0 text-base text-brand-dark" href="/blog">All articles<ArrowRight size={18} aria-hidden /></Link>}>
        <div className="post-grid pb-0">{posts.slice(0, 3).map((post) => <PostCard key={post.slug} post={post} />)}</div>
      </Section>
      <CallToAction><FlowLines tilt={0.16} lines={90} /></CallToAction>
    </>
  );
}
