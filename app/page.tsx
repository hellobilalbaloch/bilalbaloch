import Image from "next/image";
import NewYearIntro from "./components/NewYearIntro";
import { HeroSection } from "./components/hero";
import AboutSection from "./components/AboutSection";
import BooksSection from "./components/BookSection";
import ContactLinksSection from "./components/ContactLinksSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="relative">
      <NewYearIntro />
      <HeroSection />
      <AboutSection />
      <BooksSection />
      <ContactLinksSection />
      <Footer/>
    </div>
  );
}