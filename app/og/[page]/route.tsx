import { ImageResponse } from "next/og";
import { pages, pictureId } from "@/lib/pages";

/** The picture shown when a page is shared on LinkedIn, WhatsApp and similar. One for each page. */
export const generateStaticParams = () => pages.map(({ path }) => ({ page: pictureId(path) }));

export async function GET(_: Request, { params }: RouteContext<"/og/[page]">) {
  const { page: id } = await params;
  const page = pages.find(({ path }) => pictureId(path) === id);
  if (!page) return new Response("Not found", { status: 404 });
  const heading = page.path === "/" ? "Background verification for office and field teams" : page.name;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "white", backgroundImage: "linear-gradient(115deg, #0a3fd0, #0065ff 50%, #28a0ff)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}>
          <div style={{ display: "flex", padding: 14, borderRadius: 18, background: "white" }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0065ff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          BGV
        </div>
        <div style={{ display: "flex", fontSize: heading.length > 50 ? 66 : 84, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1000 }}>{heading}</div>
        <div style={{ display: "flex", fontSize: 30 }}>Checks confirmed at the source</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
