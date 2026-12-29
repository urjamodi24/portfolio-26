import { SHOW_WRITING, type Accent } from "./profile";

export type Block =
  | { type: "p"; text: string; explain?: { term: string; simply: string } }
  | { type: "h2"; text: string; id: string }
  | { type: "code"; file: string; code: string }
  | { type: "note"; text: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  tag: string;
  color: Accent;
  minutes: number;
  featured?: boolean;
  body: Block[];
};

const allPosts: Post[] = [
  {
    slug: "streaming-llm-responses-with-server-components",
    title: "Streaming LLM responses with React Server Components",
    dek: "Suspense boundaries, partial output and why your loading state is the real product when the model is slow.",
    date: "2026-10-14",
    tag: "AI · React",
    color: "cyan",
    minutes: 8,
    featured: true,
    body: [
      {
        type: "p",
        text: "When a model takes four seconds to answer, those four seconds are the product. Server Components let us stream the shell instantly and progressively reveal the answer — without shipping a client-side state machine for every token.",
        explain: { term: "Server Components", simply: "A Server Component is a kitchen that cooks the page before it's served — so your browser eats less JavaScript." },
      },
      { type: "h2", id: "why-stream", text: "Why stream at all" },
      { type: "p", text: "Perceived speed is about when something useful appears, not when everything finishes. A streamed first sentence at 400ms beats a complete answer at 4 seconds, every time I've tested it." },
      { type: "h2", id: "suspense", text: "The Suspense model" },
      { type: "p", text: "Wrap the slow part, not the page. The Suspense boundary is your loading UX — treat its fallback like a real component with real design." },
      {
        type: "code",
        file: "app/chat/page.tsx",
        code: `export default async function Page({ searchParams }) {
  return (
    <Suspense fallback={<Thinking />}>
      <Answer stream={ask(searchParams.q)} />
    </Suspense>
  );
}`,
      },
      { type: "note", text: "Keep the fallback the same size as the answer's first line — layout shift during streaming feels like a bug." },
      { type: "h2", id: "designing-the-wait", text: "Designing the wait" },
      { type: "p", text: "Show what the model is doing, not a spinner: 'reading your résumé', 'comparing with the job description'. Honest progress builds more trust than speed alone." },
      { type: "h2", id: "takeaways", text: "Takeaways" },
      { type: "list", items: ["Stream the shell, suspend the slow part.", "Make the wait informative.", "Test with a throttled model, not a fast one."] },
    ],
  },
  {
    slug: "designing-ui-for-uncertainty",
    title: "Designing UI for uncertainty: loading states for AI",
    dek: "Models are probabilistic. Your interface shouldn't pretend otherwise.",
    date: "2026-08-22",
    tag: "AI · Design",
    color: "pink",
    minutes: 7,
    body: [
      { type: "p", text: "Traditional UI assumes a request either succeeds or fails. AI features live in between: partially right, confidently wrong, or slow and then brilliant. The interface has to carry that uncertainty honestly." },
      { type: "h2", id: "show-evidence", text: "Show the evidence" },
      { type: "p", text: "In my conversation coach, every tip quotes the exact words it's based on. Users disagree more often — and trust the product more. Evidence turns a verdict into a conversation." },
      { type: "h2", id: "reversible", text: "Make every AI action reversible" },
      { type: "p", text: "Accept with Enter, undo with ⌘Z, and keep the original one click away. When mistakes are cheap, people let the model try more." },
      { type: "note", text: "A good rule: the AI may suggest anything, but only the user commits." },
      { type: "h2", id: "takeaways", text: "Takeaways" },
      { type: "list", items: ["Quote the input behind every output.", "Keep AI edits reversible.", "Describe progress in human words."] },
    ],
  },
  {
    slug: "infinite-scroll-without-jank",
    title: "Infinite scroll without jank (or lost scroll position)",
    dek: "What I learned shipping paginated issue lists in a bug tracker people use all day.",
    date: "2026-09-10",
    tag: "Performance",
    color: "pink",
    minutes: 6,
    body: [
      { type: "p", text: "Infinite scroll is easy to demo and surprisingly easy to get wrong in production: duplicate requests, jumping layouts and losing your place when you open an issue and come back." },
      { type: "h2", id: "sentinel", text: "Use a sentinel, not scroll events" },
      { type: "p", text: "An IntersectionObserver on a sentinel element near the end of the list is cheaper than listening to scroll and naturally batches work.", explain: { term: "IntersectionObserver", simply: "It's a lookout that shouts when an element comes into view, so the page doesn't have to keep checking." } },
      {
        type: "code",
        file: "use-infinite.ts",
        code: `const io = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting && !inflight.has(page)) {
    inflight.add(page);
    loadPage(page).finally(() => inflight.delete(page));
  }
}, { rootMargin: "600px" });`,
      },
      { type: "note", text: "Track in-flight pages. Fast scrolling will otherwise fire the same request twice." },
      { type: "h2", id: "skeletons", text: "Skeletons that match the real rows" },
      { type: "p", text: "A skeleton row should be the exact height of a real row. Then new data replaces it without moving anything — zero layout shift." },
      { type: "h2", id: "takeaways", text: "Takeaways" },
      { type: "list", items: ["Observe a sentinel with a generous rootMargin.", "Deduplicate in-flight requests.", "Restore scroll position when users come back."] },
    ],
  },
];

/** Empty while Writing is hidden, so article pages 404 and leave the sitemap. */
export const posts: Post[] = SHOW_WRITING ? allPosts : [];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { month: "short", year: "numeric" }).toUpperCase();
