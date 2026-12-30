import { CallToAction, PageHead } from "@/components/page-parts";
import { PostCard } from "@/components/post-card";
import { PostList } from "@/components/post-list";
import { StructuredData } from "@/components/structured-data";
import { posts, topics } from "@/content/posts";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/blog");

const trail = [{ name: "Blog" }];

export default function BlogPage() {
  return (
    <>
      <StructuredData path="/blog" trail={trail} />
      <div className="wrap">
        <div className="[&>.page-head]:pb-0">
          <PageHead trail={trail} title="Guides for hiring teams" lead="Choosing checks, reading reports and handling candidates’ data with care." />
        </div>
        <PostList
          topics={topics}
          cards={posts.map((post) => ({ key: post.slug, topic: post.topic, card: <PostCard post={post} heading="h2" />, featured: <PostCard post={post} heading="h2" featured /> }))}
        />
      </div>
      <CallToAction />
    </>
  );
}
