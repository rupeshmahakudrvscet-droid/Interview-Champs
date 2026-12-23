import { Hero } from "@/components/sections/Hero";
import { Trust } from "@/components/sections/Trust";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyUs } from "@/components/sections/WhyUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { Programs } from "@/components/sections/Programs";
import { SuccessStories } from "@/components/sections/SuccessStories";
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
      <Testimonials />
      <Programs />
      <SuccessStories />
      <FAQ />
      <CTA />
    </>
  );
}
