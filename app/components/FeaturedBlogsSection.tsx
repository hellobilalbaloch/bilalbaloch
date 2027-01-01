import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const POSTS = [
  {
    id: "1",
    coverSrc: "/images/blog-placeholder.svg",
    date: "Latest",
    readTime: "5 min read",
    title: "Explore the latest blog",
  },
];

const displayFont = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700"] });

export default function FeaturedBlogsSection() {
  return (
    <section id="featured-blogs" className="w-full scroll-mt-20 border-b border-[#E5E5E3] bg-[#F8F6F1] py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between border-b border-[#E5E5E3] pb-4">
          <h2 className={`${displayFont.className} text-2xl font-bold text-[#13221F]`}>Latest blogs</h2>
          <Link href="/blog" className="inline-flex items-center gap-2 rounded-full border border-[#13221F] px-4 py-2 text-sm font-medium text-[#13221F] transition hover:bg-[#13221F] hover:text-white">
            View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {POSTS.slice(0, 3).map((post) => (
            <Link key={post.id} href={`/blog#${post.id}`} className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#486851]">
              <div className="overflow-hidden rounded-2xl bg-[#E5E5E3]">
                <img src={post.coverSrc} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-105 motion-reduce:transform-none" />
              </div>
              <p className="mt-4 text-sm text-[#6E7275]">{post.date}, {post.readTime}</p>
              <h3 className={`${displayFont.className} mt-1 text-xl font-semibold leading-snug text-[#13221F] group-hover:underline`}>{post.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
