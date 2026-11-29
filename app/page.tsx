import Hero from "@/components/home/hero";
import Content from "@/components/home/content";
import AboutPreview from "@/components/home/about-preview";
import DirectService from "@/components/home/direct-service";
import LinerServices from "@/components/home/liner-services";
import ShippingAnimation from "@/components/home/shipping-animation";
import CompanyStats from "@/components/home/company-stats";
import ContainerTypes from "@/components/home/container-types";
import News from "@/components/home/news";
import { ChristmasHomepageDecoration } from "@/components/navbar";

export default function Page() {
  return (
    <main>
      <ChristmasHomepageDecoration />
      {/* page content */}
      <Hero />
      <ShippingAnimation />
      <LinerServices />
      <Content />
      <AboutPreview />
      <DirectService />
       <CompanyStats />
       <ContainerTypes />
        <News />
    </main>
  )
}
