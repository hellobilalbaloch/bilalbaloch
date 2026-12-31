// app/page.tsx
import NewYearIntro from "./components/NewYearIntro";
import { HomeScrollReset } from "./components/HomeScrollReset";
import { HeroSection } from "./components/hero";
import AboutSection from "./components/AboutSection";
import BooksSection from "./components/BookSection";
import ContactLinksSection from "./components/ContactLinksSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="relative">
      <HomeScrollReset />
      <NewYearIntro />
      <HeroSection />
      <AboutSection />
      <BooksSection />
      <ContactLinksSection />
      <Footer />
    </div>
  );
}
