import Image from "next/image";
import { HeroSection } from "./components/hero";
import AboutSection from "./components/AboutSection";
import BooksSection from "./components/BookSection";
import ContactLinksSection from "./components/ContactLinksSection";
import WelcomeSplash  from "./components/WelcomeSplash";

export default function Home() {
  return (
    <div className="">
        <HeroSection/>
        <AboutSection/>
        <BooksSection/>
        <ContactLinksSection/>
        <WelcomeSplash />
    </div>
  );
}
