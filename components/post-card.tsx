import Link from "next/link";
import type { Post } from "@/content/posts";
import { IsoStack } from "./iso-tile";
import { noBreak } from "./page-parts";

export function PostCard({ post, featured = false, heading: Heading = "h3" }: { post: Post; featured?: boolean; heading?: "h2" | "h3" }) {
  return (
    <Link className={`post-card ${featured ? "is-featured" : ""}`} href={`/blog/${post.slug}`}>
      <div className="post-art"><IsoStack {...post.art} /></div>
      <div>
        <span className="post-category">{post.topic}</span>
        <Heading>{noBreak(post.title)}</Heading>
        <p>{post.summary}</p>
      </div>
    </Link>
  );
}
