import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/article-layout";
import { IsoStack } from "@/components/iso-tile";
import { Breadcrumbs, CallToAction, noBreak, Section } from "@/components/page-parts";
import { PostCard } from "@/components/post-card";
import { StructuredData } from "@/components/structured-data";
import { TeamArt } from "@/components/workforce";
import { postBySlug, posts } from "@/content/posts";
import { pageMetadata } from "@/lib/pages";

export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

const findPost = async (params: PageProps<"/blog/[slug]">["params"]) => postBySlug((await params).slug) ?? notFound();

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  return pageMetadata(`/blog/${(await findPost(params)).slug}`);
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await findPost(params);
  const index = posts.indexOf(post);
  const next = [1, 2, 3].map((step) => posts[(index + step) % posts.length]);
  const trail = [{ name: "Blog", href: "/blog" }, { name: post.topic }];
  return (
    <>
      <StructuredData path={`/blog/${post.slug}`} trail={[trail[0], { name: post.title }]} />
      <article className="wrap">
        <div className="page-head pb-0">
          <div className="article-head">
            <Breadcrumbs trail={trail} />
            <h1>{noBreak(post.title)}</h1>
            <p className="byline">{post.author}, {post.date}. {post.minutes} minute read</p>
            {index === 0 ? (
              <div className="post-art team-pair"><div><TeamArt team="white-collar" eager /></div><div><TeamArt team="blue-collar" eager /></div></div>
            ) : (
              <div className="post-art"><IsoStack {...post.art} /></div>
            )}
          </div>
        </div>
        <ArticleLayout sections={post.sections} />
      </article>
      <Section tinted title="Read next">
        <div className="post-grid pb-0">{next.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </Section>
      <CallToAction />
    </>
  );
}
