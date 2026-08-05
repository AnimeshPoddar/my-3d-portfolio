import LogoSection from "@/sections/LogoSection";
import NavBar from "@/components/NavBar";
import FeatureSection from "@/sections/FeatureSection";
import Hero from "@/sections/Hero";
import ShowcaseSection from "@/sections/ShowcaseSection";
import Image from "next/image";
import ExperienceSection from "@/sections/ExperienceSection";
import TechStack from "@/sections/TechStack";
import Testimonials from "@/sections/Testimonials";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <Hero />
      <ShowcaseSection />
      <LogoSection />
      <FeatureSection />
      <ExperienceSection />
      <TechStack />
      <Testimonials />
      <Contact />
      <Footer/>
    </>
  );
}
