import { Hero } from "@/components/sections/Hero";
import { Trust } from "@/components/sections/Trust";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyUs } from "@/components/sections/WhyUs";
import { Approach } from "@/components/sections/Approach";
import { Programs } from "@/components/sections/Programs";
import { Founder } from "@/components/sections/Founder";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <Services />
      <HowItWorks />
      <WhyUs />
      <Approach />
      <Programs />
      <Founder />
      <FAQ />
      <CTA />
    </>
  );
}
