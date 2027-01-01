// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import { ArrowLeft, Bookmark, BookOpen } from "lucide-react";
// import { Plus_Jakarta_Sans } from "next/font/google";

// const displayFont = Plus_Jakarta_Sans({
//   subsets: ["latin"],
//   weight: ["500", "600", "700"],
// });

// interface Article {
//   id: string;
//   categoryLabel: string;
//   title: string;
//   subtitle: string;
//   excerpt: string;
//   author: string;
//   publishedLabel: string;
//   coverSrc?: string;
//   renderBody: (expanded: boolean) => React.ReactNode;
// }

// const ARTICLES: Article[] = [
//   {
//     id: "why-learn-things-outside-the-box",
//     categoryLabel: "Exploration",
//     title: "Why Learn Things That Don't Seem to Make Sense?",
//     subtitle:
//       "Keep your main work as the priority, and use your free time to explore outside the box.",
//     excerpt:
//       "As a student focused on math, physics, programming, security systems, and AI, why bother learning to cook? Exploration in your free time builds range without costing your priorities.",
//     author: "Bilal Baloch",
//     publishedLabel: "Published on January 1",
//     coverSrc:
//       "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1400&q=80",
//     renderBody: (expanded) => (
//       <div className="space-y-5 text-[15px] leading-[1.72] text-[#595D60] sm:text-[16px]">
//         <p>
//           In everyday life, we experience a lot, and if we look at it from
//           another perspective, we can learn from every experience. Suppose I make
//           a mistake, or I do a good deed. I can learn something from either one.
//           I can figure out why an act was bad, and make sure I never do it again.
//         </p>

//         <p>
//           But I am suggesting something a little different. As a student, I am
//           mostly busy with schoolwork, higher mathematics, physics and tech
//           subjects such as programming, security systems and AI (learning how it
//           works and how we can build our own models). So why would I learn how to
//           cook?
//         </p>

//         <p>
//           Many people may think it is useless, but it isn&apos;t. Why can&apos;t
//           I learn to cook? It is good to explore new things, rather than only
//           doing work all the time. I don&apos;t mean you should abandon your exam
//           preparation to learn cooking. But on weekends or vacations, when you are
//           free, you could learn about history, the economy, or how to make 2027
//           the best year of our lives. (I am writing this on the morning of
//           January 1st, at 9:05.)
//         </p>

//         {expanded && (
//           <div className="space-y-6 pt-2">
//             <p>
//               As a pure engineering student, I also like to understand life and
//               life cycles through biology. Likewise, if you are a biology
//               student, you could explore mathematics. You could also learn how
//               designs are made, which color palettes designers use, and much
//               more.
//             </p>

//             <p>
//               In the end, my suggestion is this: keep your studies or work as
//               your priority, but in your free time, learn something outside the
//               box. Research points the same way. A 2014 study from San Francisco
//               State University found that people who did more creative activities
//               outside work also tended to perform better at their jobs. It
//               studied working adults and does not prove cause and effect, but it
//               suggests that time spent exploring need not be time wasted.
//             </p>

//             <p className="text-sm text-[#6E7275]">
//               Research source:{" "}
//               <a
//                 href="https://phys.org/news/2014-04-creative-job.html"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="underline underline-offset-4 hover:text-[#13221F]"
//               >
//                 phys.org/news/2014-04-creative-job.html
//               </a>
//             </p>
//           </div>
//         )}
//       </div>
//     ),
//   },
//   {
//     id: "concepts-are-stronger",
//     categoryLabel: "Learning",
//     title: "Concepts Are Stronger: The Only Way You Should Study Anything",
//     subtitle:
//       "Why understanding the root idea outlasts cramming—and how memorization quietly fools us into thinking we know something.",
//     excerpt:
//       "When you memorize a formula or a definition, you borrow an answer. When you understand the concept, you can rebuild the answer from scratch whenever you need it.",
//     author: "Bilal Baloch",
//     publishedLabel: "Published on January 1",
//     coverSrc:
//       "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1400&q=80",
//     renderBody: (expanded) => (
//       <div className="space-y-5 text-[15px] leading-[1.72] text-[#595D60] sm:text-[16px]">
//         <p>
//           Most of us were taught to study the same way: read the page, highlight
//           half of it, repeat the definition until it sounds familiar, and hope it
//           stays in your head until the exam is over. It feels productive while
//           you&apos;re doing it. You close the book thinking,{" "}
//           <em className="text-[#13221F]">&ldquo;Yeah, I know this.&rdquo;</em>
//         </p>

//         <p>
//           And then a week later—or even during the test, when a question is
//           phrased slightly differently—everything goes blank.
//         </p>

//         <p>
//           That&apos;s not because your memory is bad. It&apos;s because
//           memorization literally fools us.
//         </p>

//         {expanded && (
//           <div className="space-y-6 pt-2">
//             <h2
//               className={`${displayFont.className} text-[21px] font-bold tracking-[-0.02em] text-[#13221F] sm:text-[24px]`}
//             >
//               How memorization fools you
//             </h2>
//             <p>
//               Memorization creates the illusion of understanding. When you repeat
//               a formula ten times or stare at your notes until every sentence
//               looks familiar, your brain confuses recognition with mastery.
//             </p>
//             <p>
//               Recognizing an answer when it&apos;s sitting in front of you is
//               easy. Being able to actually use it, explain why it works, or
//               apply it to a brand-new problem is completely different. Rote
//               memory stores isolated facts like loose files dumped in a folder
//               with no labels. The moment the question changes shape—even a
//               little—the memorized script breaks down.
//             </p>

//             <blockquote className="border-l-2 border-[#13221F] pl-4 italic text-[#13221F]">
//               When you memorize, you are renting an answer. When you understand a
//               concept, you own it—and you can rebuild the answer even if you
//               forget the exact words.
//             </blockquote>

//             <h2
//               className={`${displayFont.className} text-[21px] font-bold tracking-[-0.02em] text-[#13221F] sm:text-[24px]`}
//             >
//               Why concepts are stronger
//             </h2>
//             <p>
//               Concepts are the engine underneath the facts. Whether I&apos;m
//               working through Precalculus, reading foundational math, or trying
//               to understand any new skill, the moment I stop chasing the answer
//               and ask{" "}
//               <em className="text-[#13221F]">
//                 &ldquo;Why does this actually work?&rdquo;
//               </em>
//               , everything gets lighter.
//             </p>
//             <ul className="list-disc space-y-3 pl-5 marker:text-[#13221F]">
//               <li>
//                 <strong className="text-[#13221F]">
//                   Concepts compress information.
//                 </strong>{" "}
//                 Instead of memorizing ten separate formulas, one clear concept
//                 lets you derive all ten whenever you need them.
//               </li>
//               <li>
//                 <strong className="text-[#13221F]">They actually transfer.</strong>{" "}
//                 A memorized fact only works for the exact question it came from.
//                 A real concept works on problems you have never seen before.
//               </li>
//               <li>
//                 <strong className="text-[#13221F]">
//                   They don&apos;t expire after the exam.
//                 </strong>{" "}
//                 Cramming disappears in days. Understanding changes how you think,
//                 so it sticks around for years and makes the next topic easier to
//                 learn.
//               </li>
//             </ul>

//             <h2
//               className={`${displayFont.className} text-[21px] font-bold tracking-[-0.02em] text-[#13221F] sm:text-[24px]`}
//             >
//               The only way you should study anything
//             </h2>
//             <p>
//               Studying for concepts feels slower at the beginning. You
//               can&apos;t just skim a chapter and pretend you&apos;re done. You
//               have to sit with the idea, struggle through a few problems without
//               peeking at the solution, and test yourself until you can explain it
//               in plain language.
//             </p>
//             <p>
//               A simple rule I use is this: if you can&apos;t explain a topic
//               simply—without leaning on fancy words or memorized lines—you
//               don&apos;t know it yet. Go back to the foundation, find the missing
//               link, and build it up properly.
//             </p>
//             <p>
//               It takes more honesty up front, because you have to admit when
//               you&apos;re just recognizing words instead of truly understanding
//               them. But once you switch from memorizing answers to building
//               concepts, studying stops feeling like a fragile guessing game. It
//               becomes solid ground.
//             </p>
//           </div>
//         )}
//       </div>
//     ),
//   },
// ];

// function resetPageScroll() {
//   if (typeof window === "undefined") return;
//   const html = document.documentElement;
//   const body = document.body;

//   html.style.overflow = "";
//   html.style.overflowY = "";
//   html.style.height = "";
//   body.style.overflow = "";
//   body.style.overflowY = "";
//   body.style.height = "";
//   body.style.position = "";
//   body.style.top = "";
//   body.style.width = "";

//   const prevBehavior = html.style.scrollBehavior;
//   html.style.scrollBehavior = "auto";
//   window.scrollTo(0, 0);
//   html.scrollTop = 0;
//   body.scrollTop = 0;

//   requestAnimationFrame(() => {
//     window.scrollTo(0, 0);
//     html.style.scrollBehavior = prevBehavior;
//   });
// }

// function ArticleReader({
//   article,
//   onBack,
// }: {
//   article: Article;
//   onBack: () => void;
// }) {
//   const [imgError, setImgError] = useState(false);
//   const [saved, setSaved] = useState(false);
//   const [expanded, setExpanded] = useState(false);

//   return (
//     <main className="min-h-screen w-full bg-[#F8F6F1] py-8 sm:py-12 lg:py-16">
//       <div className="mx-auto max-w-[680px] px-5 sm:px-6">
//         <div className="flex items-center justify-between">
//           <button
//             type="button"
//             onClick={onBack}
//             aria-label="Back to blogs"
//             className="group inline-flex h-10 w-10 items-center justify-center rounded-full text-[#13221F] transition-colors hover:bg-[#13221F]/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
//           >
//             <ArrowLeft
//               className="h-5 w-5 transition-transform duration-200 group-hover:-translate-x-0.5"
//               aria-hidden="true"
//             />
//           </button>

//           <button
//             type="button"
//             onClick={() => setSaved((prev) => !prev)}
//             aria-pressed={saved}
//             aria-label={saved ? "Remove bookmark" : "Bookmark article"}
//             className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#13221F] text-[#F8F6F1] transition-colors hover:bg-[#2B3331] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
//           >
//             <Bookmark
//               className={`h-4 w-4 ${saved ? "fill-current" : ""}`}
//               aria-hidden="true"
//             />
//           </button>
//         </div>

//         <article className="mt-6">
//           {article.coverSrc && !imgError ? (
//             <figure className="overflow-hidden rounded-2xl bg-[#E5E5E3]">
//               <img
//                 src={article.coverSrc}
//                 alt={article.title}
//                 decoding="async"
//                 onError={() => setImgError(true)}
//                 className="aspect-[16/10] w-full object-cover"
//               />
//             </figure>
//           ) : (
//             <div className="flex aspect-[16/10] w-full items-center justify-center rounded-2xl bg-white text-[#486851]">
//               <BookOpen className="h-8 w-8" aria-hidden="true" />
//             </div>
//           )}

//           <header className="mt-6">
//             <p className="text-xs font-medium text-[#6E7275]">
//               {article.publishedLabel}
//             </p>
//             <h1
//               className={`${displayFont.className} mt-2.5 text-[28px] font-bold leading-[1.18] tracking-[-0.025em] text-[#13221F] sm:text-[34px]`}
//             >
//               {article.title}
//             </h1>
//           </header>

//           <div className="mt-5">{article.renderBody(expanded)}</div>

//           <div className="mt-8 pb-6">
//             <button
//               type="button"
//               onClick={() => setExpanded((prev) => !prev)}
//               className="w-full rounded-xl bg-[#13221F] px-6 py-4 text-sm font-medium text-[#F8F6F1] transition-colors hover:bg-[#243632] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13221F]/40"
//             >
//               {expanded ? "Show Less" : "Read More"}
//             </button>
//           </div>
//         </article>
//       </div>
//     </main>
//   );
// }

// export default function BlogPage() {
//   const [openArticleId, setOpenArticleId] = useState<string | null>(null);

//   useEffect(() => {
//     resetPageScroll();
//     return () => {
//       resetPageScroll();
//     };
//   }, []);

//   useEffect(() => {
//     resetPageScroll();
//   }, [openArticleId]);

//   const openArticle = useMemo(
//     () => ARTICLES.find((a) => a.id === openArticleId) ?? null,
//     [openArticleId]
//   );

//   if (openArticle) {
//     return (
//       <ArticleReader
//         article={openArticle}
//         onBack={() => setOpenArticleId(null)}
//       />
//     );
//   }

//   return (
//     <section
//       id="blog"
//       className="min-h-screen w-full overflow-x-clip bg-[#F8F6F1] py-14 sm:py-20 lg:py-24"
//     >
//       <div className="mx-auto max-w-[680px] px-5 sm:px-6">
//         <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-4">
//           <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#595D60]">
//             Blogs &amp; articles
//           </span>
//           <span className="text-xs font-medium text-[#6E7275] tabular-nums">
//             {ARTICLES.length} published
//           </span>
//         </div>

//         <div className="mt-8 space-y-6">
//           {ARTICLES.map((article) => (
//             <article
//               key={article.id}
//               onClick={() => setOpenArticleId(article.id)}
//               className="group cursor-pointer rounded-2xl border border-[#E5E5E3] bg-white p-5 transition-colors hover:border-[#13221F]/30 sm:p-6"
//             >
//               {article.coverSrc && (
//                 <div className="overflow-hidden rounded-xl bg-[#E5E5E3]">
//                   <img
//                     src={article.coverSrc}
//                     alt={article.title}
//                     loading="lazy"
//                     decoding="async"
//                     className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
//                   />
//                 </div>
//               )}

//               <p className="mt-5 text-xs font-medium text-[#6E7275]">
//                 {article.publishedLabel}
//               </p>

//               <h1
//                 className={`${displayFont.className} mt-2 text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-[#13221F] transition-colors group-hover:text-[#486851] sm:text-[28px]`}
//               >
//                 {article.title}
//               </h1>

//               <p className="mt-3 text-[15px] leading-[1.68] text-[#595D60]">
//                 {article.excerpt}
//               </p>

//               <div className="mt-5">
//                 <span className="inline-flex w-full items-center justify-center rounded-xl bg-[#13221F] px-5 py-3.5 text-sm font-medium text-[#F8F6F1] transition-colors group-hover:bg-[#243632]">
//                   Read More
//                 </span>
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
