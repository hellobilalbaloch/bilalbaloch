import Image from "next/image";
import { HeroSection } from "./components/hero";
import AboutSection from "./components/AboutSection";
import PrivacyPage from "./components/PrivacyPage";
import BooksSection from "./components/BookSection";
import ContactLinksSection from "./components/ContactLinksSection";

export default function Home() {
  return (
    <div className="">
        <HeroSection/>
        <AboutSection/>
        <BooksSection/>
        <ContactLinksSection/>
<PrivacyPage/>
    </div>
  );
}
