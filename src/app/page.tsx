import { HomeAbout } from "@/components/home-about";
import { HomeContact } from "@/components/home-contact";
import { HomeHero } from "@/components/home-hero";
import { HomeInsights } from "@/components/home-insights";
import { HomeProducts } from "@/components/home-products";
import { HomeSolutions } from "@/components/home-solutions";

export default function Home() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="scroll-mt-20 focus:outline-none"
    >
      <HomeHero />
      <HomeAbout />
      <HomeSolutions />
      <HomeProducts />
      <HomeInsights />
      <HomeContact />
    </main>
  );
}
